package models

import "time"

type News struct {
	ID             uint      `gorm:"primaryKey" json:"id"`
	Title          string    `json:"title"`
	Slug           string    `json:"slug"`
	Content        string    `json:"content"`
	Thumbnail string `gorm:"column:thumbnail" json:"thumbnail"`
	NewsCategoryID uint      `json:"news_category_id"`
	AuthorID       uint      `json:"author_id"`
	CreatedAt      time.Time
	UpdatedAt      time.Time

	Category NewsCategory `gorm:"foreignKey:NewsCategoryID"`
	Author   Author       `gorm:"foreignKey:AuthorID"`
}

func (News) TableName() string {
	return "news"
}