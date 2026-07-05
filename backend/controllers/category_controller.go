package controllers

import (
	"net/http"

	"ruangberita/config"
	"ruangberita/models"

	"github.com/gin-gonic/gin"
)

func GetCategories(c *gin.Context) {

	var categories []models.NewsCategory

	if err := config.DB.Find(&categories).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal mengambil kategori",
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": categories,
	})

}