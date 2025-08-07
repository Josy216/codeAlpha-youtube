export const errorHandler = (status, message, data = null) => {
    const err = new Error(message);
    err.status = status;
    err.message = message;
    return err;
};

// Alternative function for direct response handling
export const sendResponse = (res, status, message, data = null) => {
    const success = status < 400;
    return res.status(status).json({ 
        success, 
        status, 
        message,
        ...(data && { data })
    });
};