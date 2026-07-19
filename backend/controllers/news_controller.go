package controllers

import (
	"net/http"
	"strconv"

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
		"data":    news,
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

	// Tambah jumlah view
	config.DB.Model(&news).
		UpdateColumn("view_count", news.ViewCount+1)

	news.ViewCount++

	// =========================
	// BERITA TERKAIT
	// =========================

	var related []models.News

	if err := config.DB.
		Preload("Category").
		Preload("Author").
		Where("news_category_id = ?", news.NewsCategoryID).
		Where("id <> ?", news.ID).
		Order("created_at DESC").
		Limit(3).
		Find(&related).Error; err != nil {

		related = []models.News{}
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    news,
		"related": related,
	})
}

func GetNewsByCategory(c *gin.Context) {

	slug := c.Param("slug")

	var category models.NewsCategory

	if err := config.DB.
		Where("slug = ?", slug).
		First(&category).Error; err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"message": "Kategori tidak ditemukan",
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
		"data":     news,
	})
}

func GetPopularNews(c *gin.Context) {

	var news []models.News

	if err := config.DB.
		Preload("Category").
		Preload("Author").
		Order("view_count DESC").
		Limit(5).
		Find(&news).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal mengambil berita populer",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    news,
	})
}

func GetRelatedNews(c *gin.Context) {

	categoryID := c.Param("category")
	slug := c.Param("slug")

	var news []models.News

	config.DB.
		Preload("Category").
		Preload("Author").
		Where("news_category_id = ?", categoryID).
		Where("slug <> ?", slug).
		Order("created_at DESC").
		Limit(3).
		Find(&news)

	c.JSON(http.StatusOK, gin.H{
		"data": news,
	})
}

func DeleteNews(c *gin.Context) {

	id := c.Param("id")

	var news models.News

	// cek apakah berita ada
	if err := config.DB.First(&news, id).Error; err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"message": "Berita tidak ditemukan",
		})

		return
	}

	// hapus berita
	if err := config.DB.Delete(&news).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal menghapus berita",
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Berita berhasil dihapus",
	})

}

func CreateNews(c *gin.Context) {

	title := c.PostForm("title")
	slug := c.PostForm("slug")
	content := c.PostForm("content")

	categoryID, _ := strconv.ParseUint(c.PostForm("news_category_id"), 10, 64)
	authorID, _ := strconv.ParseUint(c.PostForm("author_id"), 10, 64)

	var filename string

	file, err := c.FormFile("thumbnail")

	if err == nil {

		filename = file.Filename

		if err := c.SaveUploadedFile(file, "./uploads/"+filename); err != nil {

			c.JSON(http.StatusInternalServerError, gin.H{
				"success": false,
				"message": "Gagal upload gambar",
			})

			return
		}
	}

	news := models.News{

		Title:          title,
		Slug:           slug,
		Content:        content,
		Thumbnail:      filename,
		NewsCategoryID: uint(categoryID),
		AuthorID:       uint(authorID),
		ViewCount:      0,
	}

	if err := config.DB.Create(&news).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Berita berhasil ditambahkan",
	})
}