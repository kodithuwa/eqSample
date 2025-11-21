using EqDemo;
using EqDemo.AspNetCoreMvc.DataFiltering.Services;
using EqDemo.Models;
using Korzh.EasyQuery.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

var configuration = builder.Configuration;

// Add services to the container.
builder.Services.AddDbContext<AppDbContext>(options => {
    //options.UseSqlite(configuration.GetConnectionString("EqDemoDb"));
    options.UseSqlServer(configuration.GetConnectionString("EqDemoDb"));
});

builder.Services.AddDistributedMemoryCache();
builder.Services.AddSession();

// Register EasyQuery Services
builder.Services.AddEasyQuery().UseLinqManager<EqManager<IEntity>>();
builder.Services.AddTransient(typeof(EasyQueryManagerLinq<>), typeof(EqManager<>));

builder.Services.AddControllersWithViews();

var app = builder.Build();

if (app.Environment.IsDevelopment()) {
    app.UseDeveloperExceptionPage();
}
else {
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}
app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
        name: "default",
        pattern: "{controller=Home}/{action=Index}/{id?}"
);

//Init demo database (if necessary)
app.EnsureDbInitialized(configuration, app.Environment);

app.Run();