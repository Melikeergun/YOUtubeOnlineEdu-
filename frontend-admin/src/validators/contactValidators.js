export const validateCreateContact = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.mapUrl || data.mapUrl.trim() === '') {
        errors.mapUrl = "Harita URL alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.address || data.address.trim() === '') {
        errors.address = "Adres alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.phone || data.phone.trim() === '') {
        errors.phone = "Telefon alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.email || data.email.trim() === '') {
        errors.email = "Email alanı boş bırakılamaz.";
        isValid = false;
    }

    return { isValid, errors };
};

export const validateUpdateContact = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.mapUrl || data.mapUrl.trim() === '') {
        errors.mapUrl = "Harita URL alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.address || data.address.trim() === '') {
        errors.address = "Adres alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.phone || data.phone.trim() === '') {
        errors.phone = "Telefon alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.email || data.email.trim() === '') {
        errors.email = "Email alanı boş bırakılamaz.";
        isValid = false;
    }

    return { isValid, errors };
};
