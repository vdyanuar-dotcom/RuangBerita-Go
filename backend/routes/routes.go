package routes

import (
	"net/http"

	"ruangberita/controllers"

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
		api.GET("/news", controllers.GetNews)
		api.GET("/news/:slug", controllers.GetNewsBySlug)
		api.GET("/categories", controllers.GetCategories)
		api.GET("/categories/:slug", controllers.GetNewsByCategory)
		api.GET("/authors", controllers.GetAuthors)
		api.GET("/popular", controllers.GetPopularNews)
		api.GET("/banners", controllers.GetBanners)
		api.GET("/related/:category/:slug", controllers.GetRelatedNews)
		api.POST("/news", controllers.CreateNews)
		api.DELETE("/news/:id", controllers.DeleteNews)
	}

}
