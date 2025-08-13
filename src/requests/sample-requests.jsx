import { simpleAPICall } from '../utils/requesting'
import config from '../config/config'

export const requestSampleRequest = ({ message, verbose = false }) => {
    return simpleAPICall({ 
        endpoint: `${config.api.baseUrl}${config.api.endpoints.sampleRequest}`, 
        body: { message }, 
        verbose: verbose 
    })
}