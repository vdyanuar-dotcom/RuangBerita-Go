package controllers

import (
	"net/http"

	"ruangberita/config"
	"ruangberita/models"

	"github.com/gin-gonic/gin"
)

func GetBanners(c *gin.Context) {

	var banners []models.Banner

	if err := config.DB.Find(&banners).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal mengambil banner",
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
			"success": true,
			"data": banners,
	})

}