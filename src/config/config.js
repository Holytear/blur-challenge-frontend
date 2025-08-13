// Frontend ayarları
const config = {
    // API ayarları
    api: {
        baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5153',
        endpoints: {
            companies: '/api/Company',
            sampleRequest: '/api/sample/sample-request'
        }
    },
    
    // Uygulama ayarları
    app: {
        name: import.meta.env.VITE_APP_NAME || 'Blur Challenge',
        version: import.meta.env.VITE_APP_VERSION || '1.0.0',
        language: import.meta.env.VITE_APP_LANGUAGE || 'tr'
    },

    // Geliştirme ayarları
    dev: {
        mode: import.meta.env.MODE || 'development',
        debug: import.meta.env.VITE_DEBUG_MODE === 'true'
    }
};

export default config;
