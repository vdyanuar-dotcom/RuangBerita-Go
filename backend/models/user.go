package models

import "time"

type User struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Name      string    `gorm:"size:255" json:"name"`
	Email     string    `gorm:"size:255;unique" json:"email"`
	Password  string    `gorm:"size:255" json:"-"`
	Role      int       `gorm:"default:0" json:"role"` // 1 = admin, 0 = user
	CreatedAt time.Time
	UpdatedAt time.Time
}

func (User) TableName() string {
	return "users"
}