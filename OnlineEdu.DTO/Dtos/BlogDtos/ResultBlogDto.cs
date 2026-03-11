using OnlineEdu.DTO.Dtos.BlogCategoryDtos;

namespace OnlineEdu.DTO.Dtos.BlogDtos
{
    public class ResultBlogDto
    {
        public int BlogId { get; set; }
        public string Title { get; set; }
        public string Content { get; set; }
        public string ImageUrl { get; set; }
        public System.DateTime BlogDate { get; set; }
        public int BlogCategoryId { get; set; }
        public int? WriterId { get; set; }
        public ResultBlogCategoryDto BlogCategory { get; set; }
    }
}
