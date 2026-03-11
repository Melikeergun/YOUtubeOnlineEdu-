using OnlineEdu.Business.Absract;
using OnlineEdu.DataAccess.Abstract;
using System.Linq.Expressions;

namespace OnlineEdu.Business.Concrete
{
    public class GenericManager<T> : IGenericService<T> where T : class
    {
        private readonly IRepository<T> _repository;

        public GenericManager(IRepository<T> repository)
        {
            _repository = repository;
        }

        public List<T> TGetAll()
        {
            return _repository.GetAll();
        }

        public T TGetById(int id)
        {
            return _repository.GetById(id);
        }

        public T TGetByFilter(Expression<Func<T, bool>> predicate)
        {
            return _repository.GetByFilter(predicate);
        }

        public List<T> TGetFilteredList(Expression<Func<T, bool>> predicate)
        {
            return _repository.GetFilteredList(predicate);
        }

        public void TCreate(T entity)
        {
            _repository.Create(entity);
        }

        public void TUpdate(T entity)
        {
            _repository.Update(entity);
        }

        public void TDelete(int id)
        {
            _repository.Delete(id);
        }

        public int TCount()
        {
            return _repository.Count();
        }

        public int TFilteredCount(Expression<Func<T, bool>> predicate)
        {
            return _repository.FilteredCount(predicate);
        }
    }
}