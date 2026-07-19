package controllers

import (
	"net/http"

	"ruangberita/config"
	"ruangberita/models"

	"github.com/gin-gonic/gin"
)

func GetAuthors(c *gin.Context) {

	var authors []models.Author

	if err := config.DB.Find(&authors).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal mengambil author",
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": authors,
	})
}