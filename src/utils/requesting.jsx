
export const simpleAPICall = async ({ endpoint, body = {}, method = "POST", options = {}, verbose = false }) => {
    const fetchOptions = {
        method: method,
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    }
    
    // GET olmayan istekler için body ekle
    if (method !== "GET" && method !== "HEAD") {
        fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body)
    }

    const response = await fetch(endpoint, fetchOptions)

    // İçerik olmayan yanıtları işle
    if (response.status === 204 || response.status === 205) {
        return null
    }

    const result = await response.json()
    if (!response.ok) {
        throw {
            status: response.status,
            message: result.detail
        }
    }
    else {
        if (verbose) {
            console.log(result.status, result.message)
        }
        // Data varsa onu döndür, yoksa sonucu
        return result.data !== undefined ? result.data : result
    }
}