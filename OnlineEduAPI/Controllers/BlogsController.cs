using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using OnlineEdu.Business.Absract;
using OnlineEdu.Business.Abstract;
using OnlineEdu.DTO.Dtos.BlogDtos;
using OnlineEdu.Entitiy.Entities;
using System.Collections.Generic;

namespace OnlineEduAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BlogsController : ControllerBase
    {
        private readonly IGenericService<Blog> _blogService;
        private readonly IBlogService _blogServiceWithInclude;
        private readonly IMapper _mapper;

        public BlogsController(IGenericService<Blog> blogService, IBlogService blogServiceWithInclude, IMapper mapper)
        {
            _blogService = blogService;
            _blogServiceWithInclude = blogServiceWithInclude;
            _mapper = mapper;
        }

        [HttpGet]
        public IActionResult Get()
        {
            var values = _blogServiceWithInclude.TGetBlogsWithCategories();
            return Ok(values);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var value = _blogService.TGetById(id);
            return Ok(value);
        }

        [HttpPost]
        public IActionResult Create(CreateBlogDto createBlogDto)
        {
            var newValue = _mapper.Map<Blog>(createBlogDto);
            // Tarih backend tarafinda da guvence altina aliniyor (Transcript uyarisi sonrasi ozel kurgu)
            newValue.BlogDate = System.DateTime.Now;
            _blogService.TCreate(newValue);
            return Ok("Blog oluşturuldu.");
        }

        [HttpPut]
        public IActionResult Update(UpdateBlogDto updateBlogDto)
        {
            var value = _mapper.Map<Blog>(updateBlogDto);
            _blogService.TUpdate(value);
            return Ok("Blog güncellendi.");
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            _blogService.TDelete(id);
            return Ok("Blog silindi.");
        }

        [HttpGet("GetBlogsByWriterId/{id}")]
        public IActionResult GetBlogsByWriterId(int id)
        {
            var values = _blogServiceWithInclude.TGetBlogsByWriterId(id);
            var mappedValues = _mapper.Map<List<ResultBlogDto>>(values);
            return Ok(mappedValues);
        }
    }
}
