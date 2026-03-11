export const validateCreateCourseCategory = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.categoryName || data.categoryName.trim() === '') {
        errors.categoryName = "Kurs kategori adı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.description || data.description.trim() === '') {
        errors.description = "Açıklama alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.icon || data.icon.trim() === '') {
        errors.icon = "İkon alanı boş bırakılamaz.";
        isValid = false;
    }

    return { isValid, errors };
};

export const validateUpdateCourseCategory = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.categoryName || data.categoryName.trim() === '') {
        errors.categoryName = "Kurs kategori adı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.description || data.description.trim() === '') {
        errors.description = "Açıklama alanı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.icon || data.icon.trim() === '') {
        errors.icon = "İkon alanı boş bırakılamaz.";
        isValid = false;
    }

    return { isValid, errors };
};
