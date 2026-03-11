export const emptyBlogCreateModel = {
    title: "",
    content: "",
    imageUrl: "",
    blogDate: new Date().toISOString().split('T')[0], // To keep it compatible
    blogCategoryId: ""
};

export const emptyBlogUpdateModel = {
    blogId: 0,
    title: "",
    content: "",
    imageUrl: "",
    blogDate: "",
    blogCategoryId: ""
};

export const emptyBlogResultModel = {
    blogId: 0,
    title: "",
    content: "",
    imageUrl: "",
    blogDate: "",
    blogCategoryId: 0,
    blogCategory: null
};
