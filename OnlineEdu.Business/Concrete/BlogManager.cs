using OnlineEdu.Business.Abstract;
using OnlineEdu.Business.Absract;
using OnlineEdu.DataAccess.Abstract;
using OnlineEdu.Entitiy.Entities;
using System;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace OnlineEdu.Business.Concrete
{
    public class BlogManager : IBlogService
    {
        private readonly IBlogRepository _blogRepository;

        public BlogManager(IBlogRepository blogRepository)
        {
            _blogRepository = blogRepository;
        }

        public void TCreate(Blog entity)
        {
            _blogRepository.Create(entity);
        }

        public void TDelete(int id)
        {
            _blogRepository.Delete(id);
        }

        public List<Blog> TGetAll()
        {
            return _blogRepository.GetAll();
        }

        public Blog TGetById(int id)
        {
            return _blogRepository.GetById(id);
        }

        public Blog TGetByFilter(Expression<Func<Blog, bool>> predicate)
        {
            return _blogRepository.GetByFilter(predicate);
        }

        public List<Blog> TGetFilteredList(Expression<Func<Blog, bool>> predicate)
        {
            return _blogRepository.GetFilteredList(predicate);
        }

        public int TCount()
        {
            return _blogRepository.Count();
        }

        public int TFilteredCount(Expression<Func<Blog, bool>> predicate)
        {
            return _blogRepository.FilteredCount(predicate);
        }

        public void TUpdate(Blog entity)
        {
            _blogRepository.Update(entity);
        }

        public List<Blog> TGetBlogsWithCategories()
        {
            return _blogRepository.GetBlogsWithCategories();
        }

        public List<Blog> TGetBlogsByWriterId(int writerId)
        {
            return _blogRepository.GetBlogsByWriterId(writerId);
        }
    }
}
