
import React, { useState, useMemo } from 'react';
import { Category, Product, CartItem, ViewState } from './types';
import { ProductCard } from './components/ProductCard';
import { AIChatWidget } from './components/AIChatWidget';
import { 
  ShoppingCart, Search, Menu, Monitor, Cpu, HardDrive, Trash2, Plus, Minus, 
  ArrowLeft, CheckCircle, CreditCard, ShieldCheck, Truck, Sparkles, Bot, 
  MapPin, Phone, Mail, HelpCircle, FileText, User, Star, Settings, ExternalLink,
  ChevronRight, Facebook, Instagram, Twitter, Box, Zap, Clock, Info, AlertCircle,
  History, Target, Rocket, Award, Users, Heart, Shield, Lightbulb, RefreshCw,
  Wind, Thermometer, Laptop, Package, LogOut, Bell, Lock, MapPinned
} from 'lucide-react';
import { Button } from './components/Button';

// --- MASSIVE COMPREHENSIVE INVENTORY DATA ---
const INVENTORY: Product[] = [
  // --- PC NGUYÊN BỘ (PREBUILT) ---
  { id: 'pc-1', name: 'Nexus Office Alpha v2', price: 6850000, category: Category.PREBUILT, image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=800', specs: 'Intel Pentium Gold G7400, 8GB RAM, 256GB SSD NVMe', description: 'Máy tính văn phòng tối ưu cho các tác vụ kế toán, Word, Excel và lướt web. Thiết kế case nhỏ gọn tiết kiệm không gian làm việc.' },
  { id: 'pc-2', name: 'Nexus Gaming Start-UP', price: 12900000, category: Category.PREBUILT, image: 'https://images.unsplash.com/photo-1587831990711-23ca64414477?auto=format&fit=crop&q=80&w=800', specs: 'Core i3-12100F, GTX 1650 4GB, 16GB RAM, 500GB SSD', description: 'Cấu hình nhập môn cho game thủ eSports. Chiến mượt LOL, Valorant, CS2 ở mức khung hình 144fps ổn định.' },
  { id: 'pc-3', name: 'Nexus X-Fire Streamer Edition', price: 27500000, category: Category.PREBUILT, image: 'https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?auto=format&fit=crop&q=80&w=800', specs: 'Core i5-13400F, RTX 4060 Ti 8GB, 32GB DDR5, 1TB NVMe', description: 'Bộ máy cân bằng giữa chơi game và livestream. Card đồ họa RTX 40 series hỗ trợ AV1 encoder cực tốt cho các streamer.' },
  { id: 'pc-4', name: 'Nexus Creator Pro Workflow', price: 48900000, category: Category.PREBUILT, image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800', specs: 'Ryzen 9 7900X, RTX 4070 Super, 64GB RAM DDR5, 2TB Gen4 SSD', description: 'Trạm làm việc chuyên nghiệp cho Editor và 3D Artist. Xử lý video 4K và render 3D nhanh chóng nhờ sức mạnh đa nhân từ AMD.' },
  { id: 'pc-5', name: 'Nexus Ultimate Titan 4K', price: 105000000, category: Category.PREBUILT, image: 'https://images.unsplash.com/photo-1555617766-c94804975da3?auto=format&fit=crop&q=80&w=800', specs: 'Core i9-14900K, RTX 4090 24GB, 128GB DDR5, 4TB Gen5 SSD', description: 'Tuyệt tác công nghệ với những linh kiện mạnh nhất thế giới hiện tại. Chinh phục mọi tựa game AAA ở độ phân giải 4K Ultra Settings.' },

  // --- CPUs (Vi xử lý) ---
  { id: 'cpu-1', name: 'Intel Core i3-12100F', price: 2250000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '4 nhân 8 luồng, Turbo 4.3GHz, 12MB Cache', description: 'Ông vua phân khúc giá rẻ, hiệu năng chơi game vượt trội so với mức giá.' },
  { id: 'cpu-2', name: 'Intel Core i5-13400F', price: 5650000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '10 nhân 16 luồng, Turbo 4.6GHz, 20MB Cache', description: 'Lựa chọn quốc dân cho các dàn máy gaming tầm trung nhờ sự kết hợp giữa P-core và E-core.' },
  { id: 'cpu-3', name: 'AMD Ryzen 7 7800X3D', price: 10850000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '8 nhân 16 luồng, 3D V-Cache, AM5 Slot', description: 'Vi xử lý chơi game mạnh nhất thế giới hiện nay nhờ công nghệ bộ nhớ đệm 3D đột phá.' },
  { id: 'cpu-4', name: 'Intel Core i7-14700K', price: 11450000, category: Category.CPU, image: 'https://images.unsplash.com/photo-11450000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '20 nhân 28 luồng, Turbo 5.6GHz, LGA1700', description: 'Hiệu năng đa nhiệm khủng khiếp, phù hợp cho cả gaming hi-end và làm việc đồ họa nặng.' },
  { id: 'cpu-5', name: 'Intel Core i9-14900K', price: 15850000, category: Category.CPU, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '24 nhân 32 luồng, Turbo 6.0GHz, Unlocked', description: 'Vi xử lý flagship mạnh nhất của Intel, đạt mốc xung nhịp 6.0GHz ngay khi xuất xưởng.' },

  // --- GPUs (Card đồ họa) ---
  { id: 'gpu-1', name: 'ASUS Dual RTX 3050 8GB', price: 5950000, category: Category.GPU, image: 'https://images.unsplash.com/photo-1591489378430-ef2f4c626b35?auto=format&fit=crop&q=80&w=800', specs: '8GB GDDR6, Ray Tracing, DLSS', description: 'Card đồ họa nhập môn hỗ trợ công nghệ Ray Tracing và DLSS, giúp trải nghiệm game hiện đại mượt mà hơn.' },
  { id: 'gpu-2', name: 'Gigabyte RTX 4060 Eagle OC', price: 8850000, category: Category.GPU, image: 'https://images.unsplash.com/photo-1591489378430-ef2f4c626b35?auto=format&fit=crop&q=80&w=800', specs: '8GB GDDR6, DLSS 3, 3 Fans', description: 'Hiệu năng vượt trội trên mỗi watt điện năng tiêu thụ. Công nghệ Frame Generation giúp tăng gấp đôi khung hình.' },
  { id: 'gpu-3', name: 'MSI Gaming X Slim RTX 4070 Super', price: 18950000, category: Category.GPU, image: 'https://images.unsplash.com/photo-1591489378430-ef2f4c626b35?auto=format&fit=crop&q=80&w=800', specs: '12GB GDDR6X, Ada Lovelace Architecture', description: 'Card đồ họa hoàn hảo cho gaming ở độ phân giải 2K. Thiết kế Slim mỏng nhẹ nhưng tản nhiệt cực mát.' },
  { id: 'gpu-4', name: 'Colorful Vulcan RTX 4080 Super', price: 34500000, category: Category.GPU, image: 'https://images.unsplash.com/photo-1591489378430-ef2f4c626b35?auto=format&fit=crop&q=80&w=800', specs: '16GB GDDR6X, LCD Screen, iGame Kit', description: 'Dòng sản phẩm cao cấp có tích hợp màn hình LCD hiển thị thông số. Hiệu năng tiệm cận RTX 4090.' },
  { id: 'gpu-5', name: 'ASUS ROG Strix RTX 4090 OC White', price: 62500000, category: Category.GPU, image: 'https://images.unsplash.com/photo-1591489378430-ef2f4c626b35?auto=format&fit=crop&q=80&w=800', specs: '24GB GDDR6X, Axial-tech fans, RGB Sync', description: 'Vị vua đồ họa với thiết kế trắng tinh khôi. Khả năng xử lý 4K và AI đỉnh cao nhất thế giới.' },

  // --- MAINBOARDS (Bo mạch chủ) ---
  { id: 'mb-1', name: 'ASUS Prime H610M-K DDR4', price: 2150000, category: Category.MAINBOARD, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', specs: 'Socket LGA1700, 2 khe RAM DDR4, M.2 Slot', description: 'Bo mạch chủ ổn định cho các cấu hình văn phòng và gaming phổ thông sử dụng i3/i5.' },
  { id: 'mb-2', name: 'MSI MAG B760M Mortar WiFi', price: 4450000, category: Category.MAINBOARD, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', specs: 'Chipset B760, DDR5, Wi-Fi 6E, Bluetooth 5.3', description: 'Dòng Mortar huyền thoại với hệ thống VRM mạnh mẽ, cân tốt các dòng CPU Core i7 non-K.' },
  { id: 'mb-3', name: 'ASUS TUF Gaming Z790-PLUS WIFI', price: 6850000, category: Category.MAINBOARD, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', specs: 'Chipset Z790, DDR5, PCIe 5.0 Slot', description: 'Nền tảng vững chắc cho người dùng muốn ép xung nhẹ và cần độ bền chuẩn quân đội.' },
  { id: 'mb-4', name: 'Gigabyte X670E AORUS Master', price: 10250000, category: Category.MAINBOARD, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', specs: 'Socket AM5, DDR5, PCIe 5.0 M.2 & GPU', description: 'Bo mạch chủ cao cấp cho đội đỏ AMD, hỗ trợ đầy đủ các công nghệ tương lai nhất.' },
  { id: 'mb-5', name: 'ASUS ROG Maximus Z790 Dark Hero', price: 18900000, category: Category.MAINBOARD, image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', specs: '20+1 Phase VRM, WiFi 7 Ready, Thunderbolt 4', description: 'Đỉnh cao của sự sang trọng và hiệu năng. Thiết kế Dark Hero huyền bí cùng khả năng hỗ trợ WiFi 7.' },

  // --- RAM (Bộ nhớ) ---
  { id: 'ram-1', name: 'Kingston Fury Beast 8GB DDR4', price: 650000, category: Category.RAM, image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800', specs: 'Bus 3200MHz, Tản nhiệt nhôm đen', description: 'Thanh RAM đơn cho các dàn máy văn phòng hoặc nâng cấp dần cho máy gaming.' },
  { id: 'ram-2', name: 'Lexar Thor 16GB (2x8GB) DDR4', price: 1250000, category: Category.RAM, image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800', specs: 'Bus 3600MHz, Kit Dual Channel', description: 'Lựa chọn tối ưu hiệu năng trên giá thành cho các dàn máy i5/R5 hiện nay.' },
  { id: 'ram-3', name: 'ADATA XPG Lancer RGB 32GB DDR5', price: 3450000, category: Category.RAM, image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800', specs: 'Bus 6000MHz, CL30, Mystic Light Sync', description: 'RAM DDR5 tốc độ cao với hệ thống LED RGB rực rỡ, tối ưu cho các dàn máy thế hệ mới.' },
  { id: 'ram-4', name: 'Corsair Vengeance RGB 64GB DDR5', price: 6250000, category: Category.RAM, image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800', specs: 'Bus 6400MHz, 2x32GB, iCUE Software', description: 'Dung lượng khủng cho các tác vụ làm phim chuyên nghiệp và máy ảo đa nhiệm.' },
  { id: 'ram-5', name: 'Corsair Dominator Titanium 32GB', price: 7850000, category: Category.RAM, image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=800', specs: 'Bus 7200MHz, DHX Cooling, Luxury Finish', description: 'Dòng RAM xa xỉ bậc nhất thế giới với khả năng tùy biến nắp trên và hiệu suất ép xung đỉnh cao.' },

  // --- STORAGE (Ổ cứng) ---
  { id: 'st-1', name: 'Kingston NV2 250GB M.2 NVMe', price: 850000, category: Category.STORAGE, image: 'https://images.unsplash.com/photo-1597872200370-499df5d44d7d?auto=format&fit=crop&q=80&w=800', specs: 'Gen4 x4, Read 3000MB/s', description: 'Ổ cứng quốc dân để cài Windows và các ứng dụng văn phòng cơ bản.' },
  { id: 'st-2', name: 'WD Blue SN580 500GB', price: 1450000, category: Category.STORAGE, image: 'https://images.unsplash.com/photo-1597872200370-499df5d44d7d?auto=format&fit=crop&q=80&w=800', specs: 'Gen4 x4, Read 4150MB/s', description: 'Cân bằng giữa tốc độ và giá thành cho game thủ muốn cài đặt nhiều game.' },
  { id: 'st-3', name: 'Samsung 980 Pro 1TB', price: 2950000, category: Category.STORAGE, image: 'https://images.unsplash.com/photo-1597872200370-499df5d44d7d?auto=format&fit=crop&q=80&w=800', specs: 'Gen4 x4, DRAM Cache, Read 7000MB/s', description: 'Tiêu chuẩn vàng cho các dàn máy Hi-end. Độ bền cực cao and tốc độ ổn định.' },
  { id: 'st-4', name: 'Crucial T700 1TB PCIe Gen5', price: 5850000, category: Category.STORAGE, image: 'https://images.unsplash.com/photo-1597872200370-499df5d44d7d?auto=format&fit=crop&q=80&w=800', specs: 'Gen5 x4, Read 11700MB/s, HeatSink', description: 'Kỷ nguyên tốc độ mới với giao thức Gen5, nhanh gấp đôi so với Gen4 Pro.' },
  { id: 'st-5', name: 'Seagate IronWolf Pro 8TB', price: 6250000, category: Category.STORAGE, image: 'https://images.unsplash.com/photo-1597872200370-499df5d44d7d?auto=format&fit=crop&q=80&w=800', specs: '7200RPM, 256MB Cache, NAS Grade', description: 'Giải pháp lưu trữ dữ liệu khổng lồ and an toàn cho các hệ thống server gia đình.' },

  // --- PSU (Nguồn) ---
  { id: 'psu-1', name: 'Mik Spower 500W', price: 650000, category: Category.PSU, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: 'Non-Modular, 80 Plus Standard', description: 'Nguồn giá rẻ tin cậy cho các cấu hình văn phòng không sử dụng card đồ họa rời.' },
  { id: 'psu-2', name: 'MSI MAG A650BN 650W', price: 1450000, category: Category.PSU, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: '650W, 80 Plus Bronze, Japanese Caps', description: 'Nguồn "quốc dân" cho các cấu hình RTX 4060/4060 Ti nhờ độ bền linh kiện Nhật Bản.' },
  { id: 'psu-3', name: 'Corsair RM750e 750W', price: 2950000, category: Category.PSU, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: '80 Plus Gold, Full Modular, ATX 3.0', description: 'Nguồn chuẩn ATX 3.0 hiện đại, tích hợp sẵn cáp 12VHPWR cho các dòng card RTX 40 series.' },
  { id: 'psu-4', name: 'Seasonic Focus GX-1000', price: 4850000, category: Category.PSU, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: '1000W, 80 Plus Gold, Hybrid Silent Fan', description: 'Thương hiệu nguồn số 1 thế giới. Hoạt động cực kỳ êm ái and ổn định cho i9 + RTX 4080.' },
  { id: 'psu-5', name: 'ASUS ROG Thor 1200W Platinum II', price: 10500000, category: Category.PSU, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: '80 Plus Platinum, OLED Display, Aura Sync', description: 'Mẫu nguồn xa xỉ tích hợp màn hình OLED hiển thị công suất tiêu thụ thực tế.' },

  // --- CASE (Vỏ máy) ---
  { id: 'case-1', name: 'Xigmatek NYX Air Arctic', price: 650000, category: Category.CASE, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: 'Mini Tower, Tempered Glass, White', description: 'Vỏ case trắng tinh khôi giá rẻ cho các cấu hình mATX nhỏ gọn.' },
  { id: 'case-2', name: 'DeepCool CC560 WH', price: 1250000, category: Category.CASE, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: 'Mid Tower, 4 LED Fans included', description: 'Thiết kế mặt lưới (Mesh) giúp lưu thông không khí tối ưu cho dàn máy gaming.' },
  { id: 'case-3', name: 'Lian Li Lancool 216 RGB', price: 2450000, category: Category.CASE, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: '2x 160mm ARGB Fans, Tool-less design', description: 'Vỏ case cho luồng khí tốt nhất phân khúc tầm trung với quạt 160mm khổng lồ.' },
  { id: 'case-4', name: 'Fractal Design North Charcoal', price: 4550000, category: Category.CASE, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: 'Real Wood Front Panel, Scandinavian Design', description: 'Thiết kế tối giản với mặt trước bằng gỗ thật, biến bộ PC thành một món đồ nội thất sang trọng.' },
  { id: 'case-5', name: 'Lian Li O11 Dynamic EVO XL', price: 6850000, category: Category.CASE, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800', specs: 'Full Tower, Dual Chamber, 3 Tempered Glass', description: 'Bản nâng cấp lớn nhất của dòng O11, hỗ trợ lắp đặt cùng lúc nhiều bộ tản nhiệt nước 420mm.' },

  // --- MONITOR (Màn hình) ---
  { id: 'mon-1', name: 'Samsung LS24C310 24"', price: 2350000, category: Category.MONITOR, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', specs: 'IPS Panel, 75Hz, FreeSync', description: 'Màn hình văn phòng sắc nét với góc nhìn rộng, chống mỏi mắt tốt.' },
  { id: 'mon-2', name: 'AOC 24G2SP 24"', price: 3650000, category: Category.MONITOR, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', specs: 'IPS Panel, 165Hz, 1ms MPRT', description: 'Màn hình gaming "vô đối" phân khúc 24 inch nhờ tấm nền IPS rực rỡ and tần số quét cao.' },
  { id: 'mon-3', name: 'LG 27GP850-B 27"', price: 8900000, category: Category.MONITOR, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', specs: 'Nano IPS, QHD (2K), 180Hz OC', description: 'Mẫu màn hình 2K tốt nhất hiện nay cho game thủ với tốc độ phản hồi cực nhanh.' },
  { id: 'mon-4', name: 'ASUS ProArt PA279CV 27"', price: 11500000, category: Category.MONITOR, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', specs: '4K Resolution, Delta E < 2, Calman Verified', description: 'Dành riêng cho dân thiết kế đồ họa chuyên nghiệp với độ chuẩn màu tuyệt đối.' },
  { id: 'mon-5', name: 'ASUS ROG Swift OLED PG32UCDM', price: 38500000, category: Category.MONITOR, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', specs: '32" 4K OLED, 240Hz, 0.03ms GTG', description: 'Màn hình chơi game tốt nhất thế giới hiện tại với màu đen tuyệt đối and độ phản hồi tức thì.' },

  // --- COOLER (Tản nhiệt) ---
  { id: 'cool-1', name: 'Thermalright Assassin X 120 Refined SE', price: 420000, category: Category.COOLER, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: 'Air Cooler, 4 Heatpipes, AGHP Gen3', description: 'Tản nhiệt khí quốc dân cho các CPU i3/i5, hiệu năng vượt xa quạt kèm theo máy.' },
  { id: 'cool-2', name: 'DeepCool AK620 Digital', price: 1850000, category: Category.COOLER, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: 'Dual-Tower Air Cooler, LED Temp Display', description: 'Tản nhiệt tháp đôi mạnh mẽ tích hợp màn hình hiển thị nhiệt độ CPU ngay trên đỉnh tản.' },
  { id: 'cool-3', name: 'ID-Cooling Zoomflow 360 XT', price: 1950000, category: Category.COOLER, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '360mm AIO, ARGB Sync, High Static Pressure', description: 'Tản nhiệt nước 3 fan giá cực tốt cho người dùng muốn lắp đặt dàn máy đẹp rực rỡ.' },
  { id: 'cool-4', name: 'NZXT Kraken Elite 360 RGB White', price: 7850000, category: Category.COOLER, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '360mm AIO, 2.36" LCD Screen, RGB Fans', description: 'Mẫu tản nhiệt nước AIO đẹp nhất với màn hình LCD độ phân giải cao cho phép cá nhân hóa bằng GIF.' },
  { id: 'cool-5', name: 'Lian Li Galahad II LCD 360', price: 6550000, category: Category.COOLER, image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', specs: '360mm AIO, Asetek 8th Gen Pump, 2.8" LCD', description: 'Sử dụng bơm Asetek đời mới nhất cho hiệu năng làm mát CPU i9-14900K ổn định tuyệt đối.' },
];

const BUILDER_STEPS = [
  { category: Category.CPU, name: 'Vi xử lý (CPU)', icon: Cpu },
  { category: Category.COOLER, name: 'Tản nhiệt (Cooler)', icon: Thermometer },
  { category: Category.MAINBOARD, name: 'Bo mạch chủ (Main)', icon: Box },
  { category: Category.RAM, name: 'Bộ nhớ (RAM)', icon: Zap },
  { category: Category.GPU, name: 'Card đồ họa (GPU)', icon: Monitor },
  { category: Category.STORAGE, name: 'Ổ cứng (SSD/HDD)', icon: HardDrive },
  { category: Category.PSU, name: 'Bộ nguồn (PSU)', icon: Zap },
  { category: Category.CASE, name: 'Vỏ máy (Case)', icon: Box }
];

// --- COMPONENTS ---
const Header: React.FC<{ view: ViewState; setView: (v: ViewState) => void; cartCount: number }> = ({ view, setView, cartCount }) => (
  <nav className="sticky top-0 z-40 w-full glass border-b border-slate-100 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('HOME')}>
          <div className="bg-slate-900 p-2 rounded-xl text-white group-hover:bg-brand-accent transition-all"><Monitor className="w-5 h-5" /></div>
          <span className="text-xl font-extrabold text-slate-900 tracking-tight">NexusPC</span>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          <button onClick={() => setView('SHOP')} className={`text-sm font-bold transition-colors ${view === 'SHOP' ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-900'}`}>Sản phẩm</button>
          <button onClick={() => setView('BUILDER')} className={`text-sm font-bold transition-colors ${view === 'BUILDER' ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-900'}`}>Tự build PC</button>
          <button onClick={() => setView('ABOUT')} className={`text-sm font-bold transition-colors ${view === 'ABOUT' ? 'text-brand-accent' : 'text-slate-400 hover:text-slate-900'}`}>Giới thiệu</button>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => setView('ACCOUNT')} className={`p-2.5 rounded-xl transition-colors ${view === 'ACCOUNT' ? 'bg-brand-accent text-white' : 'hover:bg-slate-50 text-slate-600'}`}><User className="w-5 h-5" /></button>
        <div className="relative cursor-pointer p-2.5 hover:bg-slate-50 rounded-xl transition-colors" onClick={() => setView('CART')}>
          <ShoppingCart className="w-5 h-5 text-slate-600" />
          {cartCount > 0 && <span className="absolute top-1 right-1 bg-brand-accent text-white text-[10px] font-black px-1.5 py-0.5 rounded-full ring-2 ring-white">{cartCount}</span>}
        </div>
      </div>
    </div>
  </nav>
);

const AccountView = () => {
    const [activeTab, setActiveTab] = useState<'PROFILE' | 'ORDERS' | 'SETTINGS'>('PROFILE');

    const orders = [
        { id: 'NX-10293', date: '12/05/2024', total: 45900000, status: 'Đang giao', items: 5 },
        { id: 'NX-10245', date: '28/04/2024', total: 2450000, status: 'Hoàn thành', items: 1 },
        { id: 'NX-09882', date: '15/03/2024', total: 125000000, status: 'Hoàn thành', items: 12 },
    ];

    return (
        <div className="max-w-6xl mx-auto py-16 px-4 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar */}
                <aside className="md:w-72 shrink-0">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
                        <div className="text-center mb-10">
                            <div className="w-24 h-24 bg-slate-100 rounded-[2rem] mx-auto mb-4 flex items-center justify-center overflow-hidden border-4 border-slate-50 shadow-inner">
                                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" />
                            </div>
                            <h3 className="font-black text-slate-900 text-lg">Nguyễn Thành Trung</h3>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Hạng thành viên: Gold</p>
                        </div>
                        <nav className="space-y-2">
                            {[
                                { id: 'PROFILE', label: 'Hồ sơ cá nhân', icon: User },
                                { id: 'ORDERS', label: 'Đơn hàng của tôi', icon: Package },
                                { id: 'SETTINGS', label: 'Cài đặt tài khoản', icon: Settings },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                                        activeTab === tab.id 
                                        ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                                        : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    {tab.label}
                                </button>
                            ))}
                            <button className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold text-red-400 hover:bg-red-50 transition-all mt-8">
                                <LogOut className="w-5 h-5" /> Đăng xuất
                            </button>
                        </nav>
                    </div>
                </aside>

                {/* Content */}
                <main className="flex-1">
                    {activeTab === 'PROFILE' && (
                        <div className="space-y-8 animate-fade-in">
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Thông tin hồ sơ</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    { label: 'Họ và tên', value: 'Nguyễn Thành Trung', icon: User },
                                    { label: 'Email', value: 'trung.nt@nexuspc.vn', icon: Mail },
                                    { label: 'Số điện thoại', value: '0987 654 321', icon: Phone },
                                    { label: 'Địa chỉ mặc định', value: 'Lầu 15, Bitexco, Q.1, HCM', icon: MapPinned },
                                ].map((field, i) => (
                                    <div key={i} className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm flex items-center gap-5">
                                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                                            <field.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{field.label}</p>
                                            <p className="text-slate-900 font-bold">{field.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button className="px-10">Chỉnh sửa thông tin</Button>
                        </div>
                    )}

                    {activeTab === 'ORDERS' && (
                        <div className="space-y-8 animate-fade-in">
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Lịch sử đơn hàng</h2>
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order.id} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-center gap-6">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-brand-accent/5 rounded-[1.5rem] flex items-center justify-center text-brand-accent">
                                                <Package className="w-8 h-8" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-1">
                                                    <span className="font-black text-slate-900">{order.id}</span>
                                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                                        order.status === 'Hoàn thành' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                                                    }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-400 font-bold">Ngày mua: {order.date} • {order.items} sản phẩm</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-black text-slate-900 mb-2">{order.total.toLocaleString()} đ</p>
                                            <button className="text-[10px] font-black text-brand-accent uppercase tracking-[0.2em] flex items-center gap-2 ml-auto hover:gap-3 transition-all">Chi tiết đơn <ChevronRight className="w-4 h-4" /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'SETTINGS' && (
                        <div className="space-y-8 animate-fade-in">
                            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Cài đặt</h2>
                            <div className="space-y-4">
                                {[
                                    { title: 'Bảo mật tài khoản', desc: 'Đổi mật khẩu, thiết lập xác thực 2 lớp.', icon: Lock },
                                    { title: 'Thông báo', desc: 'Cài đặt nhận tin nhắn khuyến mãi, cập nhật đơn hàng.', icon: Bell },
                                    { title: 'Phương thức thanh toán', desc: 'Quản lý thẻ tín dụng, ví điện tử đã liên kết.', icon: CreditCard },
                                ].map((setting, i) => (
                                    <div key={i} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-all">
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-900">
                                                <setting.icon className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{setting.title}</h4>
                                                <p className="text-sm text-slate-400 font-medium">{setting.desc}</p>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-6 h-6 text-slate-200" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

const AboutView = () => (
  <div className="animate-fade-in py-16">
    <div className="max-w-6xl mx-auto px-4 text-center">
      <span className="inline-block py-1 px-3 bg-blue-50 text-brand-accent rounded-full text-xs font-black uppercase tracking-[0.2em] mb-4">Nexus Story</span>
      <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.2]">Hành trình NexusPC</h1>
      <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-16">
        Chúng tôi không chỉ bán phần cứng, chúng tôi cung cấp chìa khóa để bạn chinh phục những đỉnh cao mới trong công việc and giải trí.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
        <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
          <ShieldCheck className="w-10 h-10 text-brand-accent mb-6" />
          <h3 className="text-xl font-bold mb-4">Cam kết 100% Chính hãng</h3>
          <p className="text-slate-500 text-sm">Mọi sản phẩm tại NexusPC đều được nhập khẩu chính ngạch từ các đối tác lớn như ASUS, MSI, Intel, AMD.</p>
        </div>
        <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
          <Truck className="w-10 h-10 text-brand-accent mb-6" />
          <h3 className="text-xl font-bold mb-4">Lắp ráp & Giao hàng 2h</h3>
          <p className="text-slate-500 text-sm">Với đội ngũ kỹ thuật lành nghề, chúng tôi hỗ trợ lắp ráp and bàn giao bộ máy tận nơi trong nội thành chỉ 2 tiếng.</p>
        </div>
        <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
          <Bot className="w-10 h-10 text-brand-accent mb-6" />
          <h3 className="text-xl font-bold mb-4">Tư vấn bởi Nexus AI</h3>
          <p className="text-slate-500 text-sm">Hệ thống AI thông minh giúp bạn tìm được sự kết hợp phần cứng tốt nhất dựa trên ngân sách thực tế.</p>
        </div>
      </div>
    </div>
  </div>
);

const PCBuilderView = ({ onComplete }: { onComplete: (parts: Product[]) => void }) => {
  const [selectedParts, setSelectedParts] = useState<Record<string, Product>>({});
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const totalPrice = useMemo(() => {
    return (Object.values(selectedParts) as Product[]).reduce((sum, p) => sum + p.price, 0);
  }, [selectedParts]);

  const handleSelect = (product: Product) => {
    setSelectedParts(prev => ({ ...prev, [product.category]: product }));
    setActiveCategory(null);
  };

  const isCompatible = (product: Product): { compatible: boolean; reason?: string } => {
    if (product.category === Category.MAINBOARD && selectedParts[Category.CPU]) {
      const cpuSocket = selectedParts[Category.CPU].specs.match(/(LGA1700|AM4|AM5|Socket [^,]+)/)?.[0];
      const mbSocket = product.specs.match(/(LGA1700|AM4|AM5|Socket [^,]+)/)?.[0];
      if (cpuSocket && mbSocket && cpuSocket !== mbSocket) {
        return { compatible: false, reason: `Cần bo mạch socket ${cpuSocket}` };
      }
    }
    if (product.category === Category.CPU && selectedParts[Category.MAINBOARD]) {
      const mbSocket = selectedParts[Category.MAINBOARD].specs.match(/(LGA1700|AM4|AM5|Socket [^,]+)/)?.[0];
      const cpuSocket = product.specs.match(/(LGA1700|AM4|AM5|Socket [^,]+)/)?.[0];
      if (cpuSocket && mbSocket && cpuSocket !== mbSocket) {
        return { compatible: false, reason: `Cần vi xử lý socket ${mbSocket}` };
      }
    }
    return { compatible: true };
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-end mb-8">
            <div>
                <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight leading-[1.2]">PC Builder</h2>
                <p className="text-slate-500">Thiết kế bộ máy riêng của bạn với AI kiểm tra tính tương thích.</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => setSelectedParts({})} className="gap-2">
                <RefreshCw className="w-4 h-4" /> Làm mới
            </Button>
          </div>

          <div className="space-y-3">
            {BUILDER_STEPS.map((step, i) => {
              const selected = selectedParts[step.category];
              return (
                <div key={step.category}>
                  <button 
                    onClick={() => setActiveCategory(prev => prev === step.category ? null : step.category)}
                    className={`w-full flex items-center justify-between p-6 bg-white border rounded-[1.5rem] transition-all hover:shadow-md text-left ${
                      activeCategory === step.category 
                        ? 'border-brand-accent ring-4 ring-brand-accent/5' 
                        : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black shrink-0 ${
                        selected ? 'bg-green-50 text-green-600' : 'bg-slate-50 text-slate-400'
                      }`}>
                        {selected ? <CheckCircle className="w-6 h-6" /> : i + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{step.name}</p>
                        <p className={`font-bold text-lg truncate ${selected ? 'text-slate-900' : 'text-slate-300'}`}>
                          {selected ? selected.name : 'Chọn linh kiện...'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {selected && <p className="font-black text-brand-accent">{selected.price.toLocaleString()} đ</p>}
                      <ChevronRight className={`w-5 h-5 text-slate-300 transition-transform ${activeCategory === step.category ? 'rotate-90' : ''}`} />
                    </div>
                  </button>

                  {activeCategory === step.category && (
                    <div className="mt-4 p-6 bg-slate-50 border border-slate-200 rounded-[1.5rem] grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in overflow-hidden shadow-inner">
                      {INVENTORY.filter(p => p.category === step.category).map(p => {
                        const { compatible, reason } = isCompatible(p);
                        return (
                          <div 
                            key={p.id} 
                            onClick={() => compatible && handleSelect(p)}
                            className={`p-4 bg-white border rounded-2xl flex items-center gap-4 transition-all ${
                              compatible ? 'border-slate-100 hover:border-brand-accent hover:shadow-sm cursor-pointer' : 'opacity-40 cursor-not-allowed border-red-100'
                            }`}
                          >
                            <img src={p.image} className="w-14 h-14 rounded-xl object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-sm text-slate-900 truncate leading-tight">{p.name}</p>
                              <p className="text-xs text-brand-accent font-black">{p.price.toLocaleString()} đ</p>
                              {!compatible && <p className="text-[10px] text-red-500 font-bold mt-1">! {reason}</p>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl sticky top-24">
            <h3 className="text-2xl font-black mb-8 tracking-tight">Cấu hình chi tiết</h3>
            <div className="space-y-4 mb-10">
              {BUILDER_STEPS.map(step => (
                <div key={step.category} className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                  <span className="text-slate-500">{step.name}</span>
                  <span className={`font-bold truncate max-w-[150px] ${selectedParts[step.category] ? 'text-white' : 'text-slate-700'}`}>
                    {selectedParts[step.category]?.name || '--'}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="pt-8 border-t border-white/10 mb-8">
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2">Tổng giá trị</p>
                <p className="text-4xl font-black text-brand-accent">{totalPrice.toLocaleString()} đ</p>
            </div>

            <Button 
                className="w-full py-5 text-lg" 
                disabled={Object.keys(selectedParts).length < 4}
                onClick={() => onComplete(Object.values(selectedParts))}
            >
                Hoàn tất cấu hình
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomeView = ({ setView }: { setView: (v: ViewState) => void }) => (
  <div className="animate-fade-in">
    <div className="hero-gradient py-32 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-brand-accent rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-blue-100">
            <Sparkles className="w-3 h-3" /> Intel 14th Gen & Ryzen 9000 Ready
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight leading-[1.2]">
          Kỷ nguyên <br/><span className="text-brand-accent">Hiệu năng mới</span>
        </h1>
        <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
          NexusPC mang đến hơn 50+ giải pháp phần cứng đa phân khúc từ Entry-level đến Ultra High-end, tích hợp AI tư vấn chuyên sâu.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" onClick={() => setView('SHOP')}>Khám phá Catalogue</Button>
          <Button variant="outline" size="lg" onClick={() => setView('BUILDER')}>Tự build máy ngay</Button>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto py-24 px-4">
        <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 text-white flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent opacity-20 blur-[100px]"></div>
            <div className="lg:w-1/2 relative z-10">
                <span className="text-brand-accent font-black uppercase tracking-widest text-xs mb-4 block">Về chúng tôi</span>
                <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">Mọi linh kiện <br/>cho mọi ngân sách</h2>
                <p className="text-slate-400 mb-8 leading-relaxed text-lg">Từ các cấu hình văn phòng tiết kiệm đến các siêu máy tính gaming 4K, NexusPC luôn có giải pháp tối ưu nhất cho nhu cầu của bạn.</p>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={() => setView('ABOUT')}>Tìm hiểu thêm</Button>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4 relative z-10">
                <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-sm text-center">
                    <p className="text-4xl font-black text-brand-accent mb-2">100%</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Chính hãng</p>
                </div>
                <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-sm text-center">
                    <p className="text-4xl font-black text-brand-accent mb-2">50+</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Mặt hàng có sẵn</p>
                </div>
            </div>
        </div>
    </div>
  </div>
);

function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [shopFilter, setShopFilter] = useState<Category | 'ALL'>('ALL');

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const addBuildToCart = (parts: Product[]) => {
    parts.forEach(p => addToCart(p));
    setView('CART');
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredInventory = useMemo(() => {
    if (shopFilter === 'ALL') return INVENTORY;
    return INVENTORY.filter(p => p.category === shopFilter);
  }, [shopFilter]);

  const categoryOptions = ['ALL', ...Object.values(Category)];

  return (
    <div className="min-h-screen bg-brand-bg text-slate-900 font-sans selection:bg-brand-accent selection:text-white">
      <Header view={view} setView={setView} cartCount={cartCount} />
      
      <main className="min-h-[80vh]">
        {view === 'HOME' && <HomeView setView={setView} />}
        {view === 'SHOP' && (
            <div className="max-w-7xl mx-auto py-16 px-4 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                    <div>
                        <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight leading-[1.2]">Nexus Catalogue</h2>
                        <p className="text-slate-500 font-medium">Linh kiện cao cấp nhất đã sẵn sàng để bạn trải nghiệm.</p>
                    </div>
                    <div className="flex flex-wrap gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-hide max-w-full">
                        {categoryOptions.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setShopFilter(cat as any)}
                                className={`px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider whitespace-nowrap transition-all duration-300 border ${
                                    shopFilter === cat 
                                    ? 'bg-slate-900 text-white border-slate-900 shadow-lg' 
                                    : 'bg-white text-slate-400 border-slate-100 hover:border-brand-accent hover:text-brand-accent'
                                }`}
                            >
                                {cat === 'ALL' ? 'Tất cả' : cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {filteredInventory.map(p => (
                    <ProductCard 
                        key={p.id} 
                        product={p} 
                        onAddToCart={() => addToCart(p)} 
                        onViewDetails={() => { setSelectedProduct(p); setView('PRODUCT_DETAIL'); }} 
                    />
                  ))}
                </div>
            </div>
        )}
        
        {view === 'PRODUCT_DETAIL' && selectedProduct && (
            <div className="max-w-7xl mx-auto py-16 px-4 animate-fade-in">
                <button onClick={() => setView('SHOP')} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 mb-12 font-bold transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Quay lại Catalogue
                </button>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div className="bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm aspect-square p-8 flex items-center justify-center">
                        <img src={selectedProduct.image} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest mb-4 bg-brand-accent/5 px-3 py-1 rounded-full w-fit">{selectedProduct.category}</span>
                        <h1 className="text-5xl font-black text-slate-900 mb-6 leading-[1.2] tracking-tight">{selectedProduct.name}</h1>
                        <p className="text-4xl font-black text-brand-accent mb-8">{selectedProduct.price.toLocaleString()} đ</p>
                        <div className="space-y-8 mb-12">
                            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                                <h4 className="font-bold text-[10px] uppercase text-slate-400 mb-2 tracking-widest">Thông số kỹ thuật</h4>
                                <p className="text-lg font-bold text-slate-700 leading-snug">{selectedProduct.specs}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-[10px] uppercase text-slate-400 mb-2 tracking-widest">Giới thiệu sản phẩm</h4>
                                <p className="text-slate-500 leading-relaxed font-medium">{selectedProduct.description}</p>
                            </div>
                        </div>
                        <Button size="lg" className="w-full md:w-fit px-12 py-5" onClick={() => addToCart(selectedProduct)}>Thêm vào giỏ hàng</Button>
                    </div>
                </div>
            </div>
        )}
        
        {view === 'BUILDER' && <PCBuilderView onComplete={addBuildToCart} />}
        {view === 'ABOUT' && <AboutView />}
        {view === 'ACCOUNT' && <AccountView />}
        
        {view === 'CART' && (
            <div className="max-w-4xl mx-auto py-20 px-4 animate-fade-in min-h-[70vh]">
                <h2 className="text-4xl font-black text-slate-900 mb-12 tracking-tight leading-[1.2]">Giỏ hàng</h2>
                {cart.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-[3rem] border border-slate-100">
                        <ShoppingCart className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                        <p className="text-slate-400 mb-10 font-bold">Giỏ hàng đang trống.</p>
                        <Button onClick={() => setView('SHOP')}>Tiếp tục mua sắm</Button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {cart.map(item => (
                            <div key={item.id} className="p-6 bg-white border border-slate-100 rounded-[2.5rem] flex items-center justify-between shadow-sm">
                                <div className="flex items-center gap-6">
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-50 p-2">
                                        <img src={item.image} className="w-full h-full object-contain" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 mb-1">{item.name}</p>
                                        <p className="text-brand-accent font-black text-sm">{item.price.toLocaleString()} đ <span className="text-slate-300 font-medium ml-2">x{item.quantity}</span></p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                     <button onClick={() => removeFromCart(item.id)} className="p-4 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        <div className="mt-12 p-12 bg-slate-900 rounded-[3.5rem] text-white flex flex-col md:flex-row justify-between items-center gap-10 shadow-2xl">
                            <div>
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Tổng giá trị thanh toán</p>
                                <p className="text-5xl font-black text-brand-accent">{cartTotal.toLocaleString()} <span className="text-xl">đ</span></p>
                            </div>
                            <Button className="w-full md:w-auto px-16 py-6 text-xl shadow-2xl shadow-brand-accent/20">Thanh toán ngay</Button>
                        </div>
                    </div>
                )}
            </div>
        )}
      </main>

      <footer className="bg-slate-900 text-white py-24 px-4 mt-20 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <Monitor className="w-8 h-8 text-brand-accent" />
              <span className="text-3xl font-black tracking-tighter">NexusPC</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              Đơn vị cung cấp giải pháp PC cao cấp bậc nhất tại Việt Nam. Kết hợp tinh hoa phần cứng and trí tuệ nhân tạo tư vấn.
            </p>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-brand-accent transition-all cursor-pointer border border-white/5"><Facebook className="w-5 h-5" /></div>
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-brand-accent transition-all cursor-pointer border border-white/5"><Instagram className="w-5 h-5" /></div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-8 tracking-tight">Hệ sinh thái</h4>
            <ul className="space-y-5 text-slate-500 text-sm font-bold">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('SHOP')}>Catalogue</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('BUILDER')}>Custom PC Builder</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => setView('ABOUT')}>Về chúng tôi</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-8 tracking-tight">Hỗ trợ</h4>
            <ul className="space-y-5 text-slate-500 text-sm font-bold">
              <li className="hover:text-white cursor-pointer transition-colors">Bảo hành tận nơi</li>
              <li className="hover:text-white cursor-pointer transition-colors">Vận chuyển 24h</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-8 tracking-tight">Showroom</h4>
            <ul className="space-y-5 text-slate-500 text-sm font-medium">
              <li className="flex gap-4"><MapPin className="w-5 h-5 text-brand-accent shrink-0" /> Quận 1, TP. Hồ Chí Minh</li>
              <li className="flex gap-4"><Phone className="w-5 h-5 text-brand-accent shrink-0" /> 1900 1234</li>
            </ul>
          </div>
        </div>
      </footer>

      <AIChatWidget inventory={INVENTORY} />
    </div>
  );
}

export default App;
