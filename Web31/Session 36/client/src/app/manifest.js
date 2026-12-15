export default function manifest() {
    return {
        id: "/",
        name: "First PWA",
        short_name: "PWA",
        description: "My Progressive Web Application",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#ffffff",
        theme_color: "#111827",
        icons: [
            {
                src: "/icons/Mystical Hooded Society Emblem.png",
                sizes: "192x192",
                type: "image/png",
            },
        ],
    };
}
