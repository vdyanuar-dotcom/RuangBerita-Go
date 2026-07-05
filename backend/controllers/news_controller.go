package controllers

import (
	"net/http"

	"ruangberita/config"
	"ruangberita/models"

	"github.com/gin-gonic/gin"
)

func GetNews(c *gin.Context) {

	var news []models.News

	err := config.DB.Preload("Category").
		Preload("Author").
		Find(&news).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal mengambil data berita",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    news,
	})
}

func GetNewsBySlug(c *gin.Context) {

	slug := c.Param("slug")

	var news models.News

	err := config.DB.
		Preload("Category").
		Preload("Author").
		Where("slug = ?", slug).
		First(&news).Error

	if err != nil {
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