export const validateCreateBlogCategory = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.name || data.name.trim() === '') {
        errors.name = "Blog kategori adı boş bırakılamaz.";
        isValid = false;
    } else if (data.name.length > 30) {
        errors.name = "Blog kategori adı en fazla 30 karakter olmalıdır.";
        isValid = false;
    }

    return { isValid, errors };
};

export const validateUpdateBlogCategory = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.name || data.name.trim() === '') {
        errors.name = "Blog kategori adı boş bırakılamaz.";
        isValid = false;
    } else if (data.name.length > 30) {
        errors.name = "Blog kategori adı en fazla 30 karakter olmalıdır.";
        isValid = false;
    }

    return { isValid, errors };
};
