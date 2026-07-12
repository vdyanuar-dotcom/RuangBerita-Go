package controllers

import (
	"net/http"

	"ruangberita/config"
	"ruangberita/models"

	"github.com/gin-gonic/gin"
)

func GetNews(c *gin.Context) {

	var news []models.News

	search := c.Query("search")

	query := config.DB.
		Preload("Category").
		Preload("Author")

	if search != "" {
		query = query.Where("title LIKE ?", "%"+search+"%")
	}

	if err := query.
		Order("created_at DESC").
		Find(&news).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal mengambil berita",
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": news,
	})

}

func GetNewsBySlug(c *gin.Context) {

	slug := c.Param("slug")

	var news models.News

	if err := config.DB.
		Preload("Category").
		Preload("Author").
		Where("slug = ?", slug).
		First(&news).Error; err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"message": "Berita tidak ditemukan",
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": news,
	})

}

func GetNewsByCategory(c *gin.Context) {

	slug := c.Param("slug")

	var category models.NewsCategory

	err := config.DB.
		Debug().
		Where("slug = ?", slug).
		First(&category).Error

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"message": err.Error(),
			"slug": slug,
		})

		return
	}

	var news []models.News

	config.DB.
		Preload("Category").
		Preload("Author").
		Where("news_category_id = ?", category.ID).
		Order("created_at DESC").
		Find(&news)

	c.JSON(http.StatusOK, gin.H{
		"category": category,
		"data": news,
	})
}