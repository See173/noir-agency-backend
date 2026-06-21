const fs = require('fs');
const path = require('path');

class DataStore {
  constructor() {
    this.dataPath = path.join(__dirname);
    this.productsFile = path.join(this.dataPath, 'products.json');
    this.newsFile = path.join(this.dataPath, 'news.json');
    this.eventsFile = path.join(this.dataPath, 'events.json');
    this.adminFile = path.join(this.dataPath, 'admin.json');
    
    this.initFiles();
  }

  initFiles() {
    this.ensureFile(this.productsFile, []);
    this.ensureFile(this.newsFile, []);
    this.ensureFile(this.eventsFile, []);
    this.ensureFile(this.adminFile, { username: 'admin', password: 'admin123' });
  }

  ensureFile(filePath, defaultData) {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    }
  }

  readData(file) {
    try {
      const data = fs.readFileSync(file, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error reading ${file}:`, error);
      return [];
    }
  }

  writeData(file, data) {
    try {
      fs.writeFileSync(file, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error(`Error writing ${file}:`, error);
      return false;
    }
  }

  // Products
  getProducts() {
    return this.readData(this.productsFile);
  }

  getProduct(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id);
  }

  addProduct(product) {
    const products = this.getProducts();
    const newProduct = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...product
    };
    products.unshift(newProduct);
    this.writeData(this.productsFile, products);
    return newProduct;
  }

  updateProduct(id, updates) {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates, updatedAt: new Date().toISOString() };
      this.writeData(this.productsFile, products);
      return products[index];
    }
    return null;
  }

  deleteProduct(id) {
    const products = this.getProducts();
    const filtered = products.filter(p => p.id !== id);
    this.writeData(this.productsFile, filtered);
    return filtered.length < products.length;
  }

  // News
  getNews() {
    return this.readData(this.newsFile);
  }

  getNewsItem(id) {
    const news = this.getNews();
    return news.find(n => n.id === id);
  }

  addNews(news) {
    const newsList = this.getNews();
    const newItem = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...news
    };
    newsList.unshift(newItem);
    this.writeData(this.newsFile, newsList);
    return newItem;
  }

  updateNews(id, updates) {
    const news = this.getNews();
    const index = news.findIndex(n => n.id === id);
    if (index !== -1) {
      news[index] = { ...news[index], ...updates, updatedAt: new Date().toISOString() };
      this.writeData(this.newsFile, news);
      return news[index];
    }
    return null;
  }

  deleteNews(id) {
    const news = this.getNews();
    const filtered = news.filter(n => n.id !== id);
    this.writeData(this.newsFile, filtered);
    return filtered.length < news.length;
  }

  // Events
  getEvents() {
    return this.readData(this.eventsFile);
  }

  getEvent(id) {
    const events = this.getEvents();
    return events.find(e => e.id === id);
  }

  addEvent(event) {
    const events = this.getEvents();
    const newEvent = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...event
    };
    events.unshift(newEvent);
    this.writeData(this.eventsFile, events);
    return newEvent;
  }

  updateEvent(id, updates) {
    const events = this.getEvents();
    const index = events.findIndex(e => e.id === id);
    if (index !== -1) {
      events[index] = { ...events[index], ...updates, updatedAt: new Date().toISOString() };
      this.writeData(this.eventsFile, events);
      return events[index];
    }
    return null;
  }

  deleteEvent(id) {
    const events = this.getEvents();
    const filtered = events.filter(e => e.id !== id);
    this.writeData(this.eventsFile, filtered);
    return filtered.length < events.length;
  }

  // Admin
  getAdmin() {
    return this.readData(this.adminFile);
  }

  verifyAdmin(username, password) {
    const admin = this.getAdmin();
    return admin.username === username && admin.password === password;
  }

  updateAdmin(username, password) {
    this.writeData(this.adminFile, { username, password });
  }
}

module.exports = new DataStore();
