from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.responses import PlainTextResponse
import vtracer
import tempfile
import os
from PIL import Image
import io

app = FastAPI(title="VTracer Microservice")

CONFIGS = {
    "LOGO": {
        "colormode": "color",
        "hierarchical": "stacked",
        "mode": "polygon",
        "filter_speckle": 4,
        "color_precision": 8,
        "layer_difference": 16,
        "corner_threshold": 60,
        "length_threshold": 4.0,
        "max_iterations": 10,
        "splice_threshold": 45,
        "path_precision": 3,
    },
    "CAMISETA": {
        "colormode": "color",
        "hierarchical": "stacked",
        "mode": "spline",
        "filter_speckle": 6,
        "color_precision": 6,
        "layer_difference": 20,
        "corner_threshold": 60,
        "length_threshold": 4.0,
        "max_iterations": 10,
        "splice_threshold": 45,
        "path_precision": 3,
    },
    "ADESIVO": {
        "colormode": "color",
        "hierarchical": "stacked",
        "mode": "spline",
        "filter_speckle": 4,
        "color_precision": 8,
        "layer_difference": 16,
        "corner_threshold": 60,
        "length_threshold": 4.0,
        "max_iterations": 10,
        "splice_threshold": 45,
        "path_precision": 3,
    },
    "CORTE": {
        "colormode": "binary",
        "hierarchical": "cutout",
        "mode": "polygon",
        "filter_speckle": 10,
        "color_precision": 2,
        "layer_difference": 48,
        "corner_threshold": 90,
        "length_threshold": 4.0,
        "max_iterations": 10,
        "splice_threshold": 45,
        "path_precision": 2,
    },
    "SUBLIMACAO": {
        "colormode": "color",
        "hierarchical": "stacked",
        "mode": "spline",
        "filter_speckle": 2,
        "color_precision": 10,
        "layer_difference": 8,
        "corner_threshold": 60,
        "length_threshold": 4.0,
        "max_iterations": 10,
        "splice_threshold": 45,
        "path_precision": 4,
    },
    "PREMIUM": {
        "colormode": "color",
        "hierarchical": "stacked",
        "mode": "spline",
        "filter_speckle": 1,
        "color_precision": 10,
        "layer_difference": 6,
        "corner_threshold": 60,
        "length_threshold": 4.0,
        "max_iterations": 10,
        "splice_threshold": 45,
        "path_precision": 5,
    },
}


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/vectorize", response_class=PlainTextResponse)
async def vectorize(
    file: UploadFile = File(...),
    use_case: str = Form(default="LOGO"),
    quality: str = Form(default="PROFISSIONAL"),
):
    config = dict(CONFIGS.get(use_case.upper(), CONFIGS["LOGO"]))

    if quality == "RAPIDO":
        config["filter_speckle"] = config["filter_speckle"] * 2
        config["color_precision"] = max(2, config["color_precision"] - 2)
    elif quality == "PREMIUM":
        config["filter_speckle"] = max(1, config["filter_speckle"] - 2)
        config["color_precision"] = min(10, config["color_precision"] + 2)

    content = await file.read()
    tmp_input_path = None
    tmp_output_path = None

    try:
        img = Image.open(io.BytesIO(content))
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGBA")
        else:
            img = img.convert("RGB")

        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp_in:
            img.save(tmp_in.name, "PNG")
            tmp_input_path = tmp_in.name

        with tempfile.NamedTemporaryFile(suffix=".svg", delete=False) as tmp_out:
            tmp_output_path = tmp_out.name

        vtracer.convert_image_to_svg_py(tmp_input_path, tmp_output_path, **config)

        with open(tmp_output_path, "r", encoding="utf-8") as f:
            svg_content = f.read()

        return svg_content

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro na vetorização: {str(e)}")
    finally:
        if tmp_input_path and os.path.exists(tmp_input_path):
            os.unlink(tmp_input_path)
        if tmp_output_path and os.path.exists(tmp_output_path):
            os.unlink(tmp_output_path)
