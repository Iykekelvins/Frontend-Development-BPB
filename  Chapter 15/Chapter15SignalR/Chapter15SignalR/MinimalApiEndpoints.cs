using CommunicationExamples.Models;

namespace CommunicationExamples;

public static class MinimalApiEndpoints
{
    public static void MapProductEndpoints(this WebApplication app)
    {
        var products = new List<Product>
        {
            new() { Id = 1, Name = "Laptop", Price = 999.99m, Category = "Electronics", Stock = 50 },
            new() { Id = 2, Name = "Mouse", Price = 29.99m, Category = "Electronics", Stock = 200 },
            new() { Id = 3, Name = "Keyboard", Price = 79.99m, Category = "Electronics", Stock = 150 }
        };

        var group = app.MapGroup("/api/v1/products").WithTags("Products");

        group.MapGet("/", () => Results.Ok(products));

        group.MapGet("/{id}", (int id) =>
        {
            var product = products.FirstOrDefault(p => p.Id == id);
            return product != null
                ? Results.Ok(product)
                : Results.NotFound(new { message = $"Product {id} not found" });
        });

        group.MapPost("/", (Product newProduct) =>
        {
            newProduct.Id = products.Max(p => p.Id) + 1;
            products.Add(newProduct);
            return Results.Created($"/api/v1/products/{newProduct.Id}", newProduct);
        });

        group.MapPut("/{id}", (int id, Product updated) =>
        {
            var product = products.FirstOrDefault(p => p.Id == id);
            if (product == null) return Results.NotFound();
            product.Name = updated.Name;
            product.Price = updated.Price;
            product.Category = updated.Category;
            product.Stock = updated.Stock;
            return Results.Ok(product);
        });

        group.MapDelete("/{id}", (int id) =>
        {
            var product = products.FirstOrDefault(p => p.Id == id);
            if (product == null) return Results.NotFound();
            products.Remove(product);
            return Results.NoContent();
        });
    }
}