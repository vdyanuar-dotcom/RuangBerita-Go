package models

import "time"

type NewsCategory struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Name      string    `json:"name"`
	CreatedAt time.Time
	UpdatedAt time.Time
}

func (NewsCategory) TableName() string {
	return "news_categories"
}