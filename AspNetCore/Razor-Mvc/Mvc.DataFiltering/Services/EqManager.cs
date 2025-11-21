namespace EqDemo.AspNetCoreMvc.DataFiltering.Services
{
    using Korzh.EasyQuery;
    using Korzh.EasyQuery.Linq;
    using Korzh.EasyQuery.Services;
    using System;
    using System.Linq;
    using System.Threading;
    using System.Threading.Tasks;
    using static System.Runtime.InteropServices.JavaScript.JSType;

    public class EqManager<T> : EasyQueryManagerLinq<T>
    {
        public EqManager(IModelLoader modelLoader)
            : base()
        {
            this.ModelLoader = modelLoader;
        }

        public EqManager(EasyQueryOptions options) : base(options)
        {
        }

        public EqManager(IServiceProvider services, EasyQueryOptions options)
            : base(options, services)
        {

        }

        protected override Task<bool> TryLoadModelAsync(DataModel model, string modelId, CancellationToken ct = default)
        {

            var type = typeof(EqDemo.Models.Product).Assembly.GetTypes().FirstOrDefault(x => x.Name == modelId);
            if (type == null)
            {
                return Task.FromResult(false);
            }
            model.LoadFromEntityType(type);
            model.SortEntities();
            return Task.FromResult(true);
        }

        protected override void TuneBuilder(IQueryBuilder builder)
        {
            base.TuneBuilder(builder);
            builder.Options.UseTimezoneOffset = true;
        }
    }
}
