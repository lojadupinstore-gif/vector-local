import io
import vtracer
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.responses import PlainTextResponse
from PIL import Image

app = FastAPI()

MAX_DIM = 800

USECASE_DEFAULTS = {
    "LOGO":       dict(colormode="color",  hierarchical="stacked", mode="polygon", filter_speckle=4,  color_precision=6,  layer_difference=16),
    "CAMISETA":   dict(colormode="color",  hierarchical="stacked", mode="spline",  filter_speckle=6,  color_precision=5,  layer_difference=20),
    "ADESIVO":    dict(colormode="color",  hierarchical="stacked", mode="spline",  filter_speckle=4,  color_precision=6,  layer_difference=16),
    "CORTE":      dict(colormode="binary", hierarchical="cutout",  mode="polygon", filter_speckle=10, color_precision=2,  layer_difference=48),
    "SUBLIMACAO": dict(colormode="color",  hierarchical="stacked", mode="spline",  filter_speckle=2,  color_precision=7,  layer_difference=8),
    "PREMIUM":    dict(colormode="color",  hierarchical="stacked", mode="spline",  filter_speckle=1,  color_precision=8,  layer_difference=6),
}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/vectorize", response_class=PlainTextResponse)
async def vectorize(
    file: UploadFile = File(...),
    use_case: str = Form("LOGO"),
    quality: str = Form("PADRAO"),
):
    params = USECASE_DEFAULTS.get(use_case.upper(), USECASE_DEFAULTS["LOGO"]).copy()

    if quality.upper() == "RAPIDO":
        params["filter_speckle"] = min(params["filter_speckle"] * 2, 20)
        params["color_precision"] = max(params["color_precision"] - 2, 1)
    elif quality.upper() == "SUPERIOR":
        params["filter_speckle"] = max(params["filter_speckle"] - 1, 1)
        params["color_precision"] = min(params["color_precision"] + 1, 8)

    raw = await file.read()
    try:
        img = Image.open(io.BytesIO(raw)).convert("RGBA")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Imagem inválida: {e}")

    if img.width > MAX_DIM or img.height > MAX_DIM:
        img.thumbnail((MAX_DIM, MAX_DIM), Image.LANCZOS)

    buf = io.BytesIO()
    img.save(buf, format="PNG")
    png_bytes = buf.getvalue()

    try:
        svg = vtracer.convert_raw_image_to_svg(png_bytes, img_format="png", **params)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"vtracer falhou: {e}")

    return svg
