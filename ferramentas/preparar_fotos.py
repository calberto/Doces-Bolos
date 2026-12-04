"""
Prepara as fotos de uma cliente para o site.

Para cada foto da pasta de entrada, cria 4 versões no formato que o site espera:
  nome-800.jpg, nome-1600.jpg, nome-800.webp, nome-1600.webp
cortadas na proporção 4:3 (a mesma das fotos do modelo).

Uso:
  pip install pillow
  python preparar_fotos.py pasta-com-fotos-originais pasta-do-site/img

Depois, em dados.js, use o nome sem o final. Ex.: arquivo: "img/bolo-chocolate"
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

LARGURAS = (800, 1600)
PROPORCAO = (4, 3)
EXTENSOES = {".jpg", ".jpeg", ".png", ".webp"}


def nome_limpo(texto):
    """'Bolo de Chocolate.JPG' -> 'bolo-de-chocolate'"""
    import unicodedata
    t = unicodedata.normalize("NFKD", texto).encode("ascii", "ignore").decode()
    t = "".join(c if c.isalnum() else "-" for c in t.lower())
    return "-".join(p for p in t.split("-") if p)


def preparar(origem, destino):
    destino.mkdir(parents=True, exist_ok=True)
    fotos = [f for f in sorted(origem.iterdir()) if f.suffix.lower() in EXTENSOES]
    if not fotos:
        print("Nenhuma foto encontrada em", origem)
        return
    for foto in fotos:
        img = ImageOps.exif_transpose(Image.open(foto)).convert("RGB")
        nome = nome_limpo(foto.stem)
        for largura in LARGURAS:
            altura = largura * PROPORCAO[1] // PROPORCAO[0]
            pronta = ImageOps.fit(img, (largura, altura), Image.LANCZOS)
            pronta.save(destino / f"{nome}-{largura}.jpg", quality=82, optimize=True, progressive=True)
            pronta.save(destino / f"{nome}-{largura}.webp", quality=78, method=6)
        print(f"ok  {foto.name}  ->  img/{nome}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)
    preparar(Path(sys.argv[1]), Path(sys.argv[2]))
