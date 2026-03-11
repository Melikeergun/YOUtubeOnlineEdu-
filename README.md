# YouTube Online Edu Project

Bu proje öğrenci ve eğitmenler için geliştirilmiş, dinamik içeriklerin yönetilebildiği bir online eğitim platformudur. Proje, frontend tarafında React (Vite) kullanan iki ayrı uygulamadan (`frontend-admin` ve `frontend-public`) ve arka planda çalışan bir .NET Web API (`OnlineEduAPI`) uygulamasından oluşmaktadır.

## 🚀 Başlarken

Projeyi bilgisayarınıza klonlayıp çalıştırmak için aşağıdaki adımları sırayla takip ediniz.

### 📋 Gereksinimler

*   **Node.js** (v18 veya üzeri önerilir)
*   **.NET 10.0 SDK** (Projenin `.NET 10.0` kullanılarak derlendiğinden emin olun)
*   **SQL Server** (Örn. SQL Server Express veya Developer Edition)

---

### 🗄️ Veritabanı Kurulumu

Projede Entity Framework Core Code-First yaklaşımı kullanılmıştır. Veritabanını kurmak için iki farklı yöntem tercih edebilirsiniz:

#### Yöntem 1: Hazır SQL Scriptini Çalıştırmak (En Kolayı)
Ana klasörde bulunan `DatabaseSchema.sql` isimli dosyayı SQL Server Management Studio (SSMS) veya Azure Data Studio gibi bir araç ile açıp `Execute` diyerek tüm tabloları ve varsayılan verileri tek seferde oluşturabilirsiniz.

#### Yöntem 2: EF Core Migrations ile Kurulum
Bir terminal (komut satırı) açarak ana proje dizininde şu komutu çalıştırabilirsiniz:
```bash
dotnet ef database update --project OnlineEdu.DataAccess --startup-project OnlineEduAPI
```

**(Not):** `OnlineEduAPI\appsettings.json` dosyasındaki `ConnectionStrings:SqlConnection` kısmının SQL sunucunuzla (örn. `.\SQLEXPRESS`) eşleştiğinden emin olun.

---

### ⚙️ API (Backend) Çalıştırma

Veritabanı kurulduktan sonra .NET Core API'yi ayağa kaldırmalısınız:

1. Terminali proje kök dizininde açın.
2. Aşağıdaki komut ile API'yi çalıştırın:
```bash
dotnet run --project OnlineEduAPI/OnlineEduAPI.csproj
```
API varsayılan olarak `https://localhost:7087` veya benzer bir portta çalışacaktır (Swagger arayüzü ile test edebilirsiniz).

---

### 🎨 Frontend'leri Çalıştırma

Projede iki adet React uygulaması vardır. İkisini de başlatmak için ayrı ayrı terminaller açmalısınız.

#### 1. Admin Paneli (`frontend-admin`)
```bash
cd frontend-admin
npm install       # Bağımlılıkları yükler
npm run dev       # Projeyi başlatır
```

#### 2. Kullanıcı Arayüzü (`frontend-public`)
```bash
cd frontend-public
npm install       # Bağımlılıkları yükler
npm run dev       # Projeyi başlatır
```

---

## 🛠 Proje Yapısı

*   **`OnlineEduAPI/`**: .NET RESTful API giriş noktası ve kuralları.
*   **`OnlineEdu.Business/`**: İş kurallarını barındıran katman.
*   **`OnlineEdu.DataAccess/`**: Entity Framework veritabanı bağlamı ve Repository sınıflarımız.
*   **`OnlineEdu.DTO/`**: Veri transfer nesnelerinin (Data Transfer Objects) bulunduğu bölüm.
*   **`OnlineEdu.Entitiy/`**: Veritabanı tablolarımıza karşılık gelen varlık sınıfı modellerimiz.
*   **`frontend-admin/`**: Vite + React ile hazırlanmış kontrol paneli (Dashboard).
*   **`frontend-public/`**: Vite + React ile hazırlanmış ana site (ziyaretçiler, kurslar vb.).
*   **`DatabaseSchema.sql`**: Pratik kurulum için birleştirilmiş ve dışarı aktarılmış SQL Veritabanı Şeması.

---
*Geliştiren: Melike Ergün & Katkıda Bulunanlar*
