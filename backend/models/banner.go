package models

import "time"

type Banner struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Title     string    `json:"title"`
	Image     string    `json:"image"`
	CreatedAt time.Time
	UpdatedAt time.Time
}

func (Banner) TableName() string {
	return "banners"
}