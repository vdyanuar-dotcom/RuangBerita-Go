package routes

import (
	"net/http"

	"ruangberita/controllers"
	"ruangberita/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {

	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "Selamat Datang di Ruang Berita API",
		})
	})

	api := r.Group("/api")
	{
		// Auth
		api.POST("/login", controllers.Login)
		api.POST("/register", controllers.Register)
		api.GET("/me", middleware.AuthMiddleware(), controllers.Me)

		// Publik (semua orang bisa akses)
		api.GET("/news", controllers.GetNews)
		api.GET("/news/:slug", controllers.GetNewsBySlug)
		api.GET("/categories", controllers.GetCategories)
		api.GET("/categories/:slug", controllers.GetNewsByCategory)
		api.GET("/authors", controllers.GetAuthors)
		api.GET("/popular", controllers.GetPopularNews)
		api.GET("/banners", controllers.GetBanners)
		api.GET("/related/:category/:slug", controllers.GetRelatedNews)

		// Khusus admin (wajib login + role admin)
		admin := api.Group("/")
		admin.Use(middleware.AuthMiddleware(), middleware.AdminOnly())
		{
			admin.POST("/news", controllers.CreateNews)
			admin.DELETE("/news/:id", controllers.DeleteNews)
		}
	}
}