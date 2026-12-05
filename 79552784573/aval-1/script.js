package com.exemplo.cloneinstagram;

public class Postagem {
    private String usuario;
    private String inicialAvatar;
    private String fotoPerfilUrl;
    private boolean ehAdicionarStory;

    public Postagem(String usuario, String inicialAvatar, String fotoPerfilUrl, boolean ehAdicionarStory) {
        this.usuario = usuario;
        this.inicialAvatar = inicialAvatar;
        this.fotoPerfilUrl = fotoPerfilUrl;
        this.ehAdicionarStory = ehAdicionarStory;
    }

    public String getUsuario() {
        return usuario;
    }

    public String getInicialAvatar() {
        return inicialAvatar;
    }

    public String getFotoPerfilUrl() {
        return fotoPerfilUrl;
    }

    public boolean isEhAdicionarStory() {
        return ehAdicionarStory;
    }
}