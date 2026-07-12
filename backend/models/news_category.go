package models

import "time"

type NewsCategory struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Title     string    `gorm:"column:title" json:"title"`
	Slug      string    `gorm:"column:slug" json:"slug"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

func (NewsCategory) TableName() string {
	return "news_categories"
}