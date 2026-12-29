const MOONLIGHT_CONFIG = {
    dataOwner: "nueki12kk-jpg",
    dataRepo: "Pl.sicraplbirrt.07140.",
    dataBranch: "main",
    // Links da pagina de download (download.html). Troque pelos links reais (https://...).
    // Enquanto o valor nao for um link http(s), o botao aparece desativado como "EM BREVE".
    // Suba os arquivos 1.1.1 e cole os links. Vazio = botao "EM BREVE".
    downloads: {
        windowsX64: "",
        windowsX86: "",
        macArm64: "",
        macX64: "",
        linuxX64: "",
        jarInstaller: ""
    },
    get cdnBase() {
        return `https://cdn.jsdelivr.net/gh/${this.dataOwner}/${this.dataRepo}@${this.dataBranch}/players/`;
    }
};
