export const validateCreateSocialMedia = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.title || data.title.trim() === '') {
        errors.title = "Sosyal medya adı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.url || data.url.trim() === '') {
        errors.url = "Sosyal medya bağlantı adresi boş bırakılamaz.";
        isValid = false;
    }

    if (!data.icon || data.icon.trim() === '') {
        errors.icon = "İkon alanı boş bırakılamaz.";
        isValid = false;
    }

    return { isValid, errors };
};

export const validateUpdateSocialMedia = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.title || data.title.trim() === '') {
        errors.title = "Sosyal medya adı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.url || data.url.trim() === '') {
        errors.url = "Sosyal medya bağlantı adresi boş bırakılamaz.";
        isValid = false;
    }

    if (!data.icon || data.icon.trim() === '') {
        errors.icon = "İkon alanı boş bırakılamaz.";
        isValid = false;
    }

    return { isValid, errors };
};
