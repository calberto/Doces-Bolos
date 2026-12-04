"""
Gera UM arquivo .html com tudo dentro (visual, dados, script e fotos),
para mandar por WhatsApp ou e-mail. Quem recebe só precisa abrir o arquivo.
(As fontes ainda vêm da internet; sem internet, aparece uma fonte parecida.)

Uso:
  python gerar_arquivo_unico.py modelo/index.html site-da-cliente.html
  python gerar_arquivo_unico.py demos/maison-clara/index.html maison-clara.html

Para publicar na internet, prefira o GitHub Pages (veja NOVO-CLIENTE.md):
o arquivo único fica mais pesado e usa as fotos só em tamanho menor.
"""
import base64
import re
import sys
from pathlib import Path


def ler(caminho):
    return Path(caminho).read_text(encoding="utf-8")


def gerar(entrada, saida):
    entrada = Path(entrada).resolve()
    pasta = entrada.parent
    html = ler(entrada)

    # Embute o CSS
    def css(m):
        return "<style>\n" + ler(pasta / m.group(1)) + "\n</style>"
    html = re.sub(r'<link rel="stylesheet" href="([^"]+\.css)">', css, html)

    # Descobre as fotos citadas em dados.js e embute a versão 800 em WebP
    m_dados = re.search(r'<script src="([^"]*dados\.js)"></script>', html)
    fotos = {}
    if m_dados:
        dados = ler(pasta / m_dados.group(1))
        for arquivo in sorted(set(re.findall(r'arquivo:\s*"([^"]+)"', dados))):
            chave = arquivo + "-800.webp"
            caminho = pasta / chave
            if caminho.exists():
                b64 = base64.b64encode(caminho.read_bytes()).decode()
                fotos[chave] = "data:image/webp;base64," + b64
            else:
                print("aviso: foto não encontrada:", caminho)
    mapa = ",\n".join(f'  "{k}": "{v}"' for k, v in fotos.items())
    bloco_fotos = "<script>\nwindow.FOTOS_EMBUTIDAS = {\n" + mapa + "\n};\n</script>\n"

    # Embute os scripts (dados.js e site.js)
    def js(m):
        return "<script>\n" + ler(pasta / m.group(1)).replace("</script", "<\\/script") + "\n</script>"
    html = re.sub(r'<script src="([^"]+\.js)"></script>', js, html)
    html = html.replace("</head>", bloco_fotos + "</head>", 1)

    Path(saida).write_text(html, encoding="utf-8")
    kb = Path(saida).stat().st_size // 1024
    print(f"ok  {saida}  ({kb} KB, {len(fotos)} fotos embutidas)")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)
    gerar(sys.argv[1], sys.argv[2])
