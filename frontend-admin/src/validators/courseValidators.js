export const validateCreateCourse = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.courseName || data.courseName.trim() === '') {
        errors.courseName = "Kurs adı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.imageUrl || data.imageUrl.trim() === '') {
        errors.imageUrl = "Görsel adresi boş bırakılamaz.";
        isValid = false;
    }

    // Price validation (required and numeric)
    if (data.price === undefined || data.price === null || data.price === '') {
        errors.price = "Fiyat alanı boş bırakılamaz.";
        isValid = false;
    } else if (isNaN(data.price)) {
        errors.price = "Fiyat sayısal bir değer olmalıdır.";
        isValid = false;
    }

    if (!data.courseCategoryId || data.courseCategoryId === '') {
        errors.courseCategoryId = "Kurs kategorisi seçilmelidir.";
        isValid = false;
    }

    return { isValid, errors };
};

export const validateUpdateCourse = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.courseName || data.courseName.trim() === '') {
        errors.courseName = "Kurs adı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.imageUrl || data.imageUrl.trim() === '') {
        errors.imageUrl = "Görsel adresi boş bırakılamaz.";
        isValid = false;
    }

    // Price validation (required and numeric)
    if (data.price === undefined || data.price === null || data.price === '') {
        errors.price = "Fiyat alanı boş bırakılamaz.";
        isValid = false;
    } else if (isNaN(data.price)) {
        errors.price = "Fiyat sayısal bir değer olmalıdır.";
        isValid = false;
    }

    if (!data.courseCategoryId || data.courseCategoryId === '') {
        errors.courseCategoryId = "Kurs kategorisi seçilmelidir.";
        isValid = false;
    }

    return { isValid, errors };
};
