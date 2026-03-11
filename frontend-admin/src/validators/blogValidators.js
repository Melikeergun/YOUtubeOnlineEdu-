export const validateCreateBlog = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.title || data.title.trim() === '') {
        errors.title = "Blog başlığı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.content || data.content.trim() === '') {
        errors.content = "Blog açıklaması boş bırakılamaz.";
        isValid = false;
    }

    if (!data.imageUrl || data.imageUrl.trim() === '') {
        errors.imageUrl = "Görsel adresi boş bırakılamaz.";
        isValid = false;
    }

    if (!data.blogCategoryId || data.blogCategoryId === '') {
        errors.blogCategoryId = "Blog kategorisi seçilmelidir.";
        isValid = false;
    }

    return { isValid, errors };
};

export const validateUpdateBlog = (data) => {
    const errors = {};
    let isValid = true;

    if (!data.title || data.title.trim() === '') {
        errors.title = "Blog başlığı boş bırakılamaz.";
        isValid = false;
    }

    if (!data.content || data.content.trim() === '') {
        errors.content = "Blog açıklaması boş bırakılamaz.";
        isValid = false;
    }

    if (!data.imageUrl || data.imageUrl.trim() === '') {
        errors.imageUrl = "Görsel adresi boş bırakılamaz.";
        isValid = false;
    }

    if (!data.blogCategoryId || data.blogCategoryId === '') {
        errors.blogCategoryId = "Blog kategorisi seçilmelidir.";
        isValid = false;
    }

    return { isValid, errors };
};
