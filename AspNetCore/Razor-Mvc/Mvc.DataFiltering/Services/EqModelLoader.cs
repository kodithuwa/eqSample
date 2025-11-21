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

    public class EqModelLoader : IModelLoader
    {
        public async Task<bool> LoadModelAsync(DataModel model, string modelId, CancellationToken ct = default)
        {
            var type = typeof(EqDemo.Models.Order).Assembly.GetTypes().FirstOrDefault(x => x.Name == modelId);
            if (type == null)
                throw new Exception($"Model type '{modelId}' not found.");

            model = new DataModel();
            model.LoadFromEntityType(type);
            model.SortEntities();
            await Task.CompletedTask;
            return !model.IsEmpty;
        }
    }
}
