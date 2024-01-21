---
title: "Second Blog Post"
description: This is an example blog post
date: 2024-01-20
tags: ["redgin", "web components", "custom elements", "library"]
---

# Introducing Redgin: Simplifying Web Component Development

### 🚀 Elevate Your Web Component Game with Redgin

Are you ready to supercharge your web component development? Look no further! We're excited to introduce Redgin, our latest JavaScript library designed to streamline the creation of powerful and customizable web components.

## Why Redgin?

### 

```html
// via html
<script type="module" src="https://cdn.jsdelivr.net/npm/redgin@latest/dist/redgin.min.js"></script>

```


Or install it via npm:



```bash

npm i redgin

```
## Usage



1. **Import the Library:**



```javascript

// via js

import { Redgin, watch, getset, html } from 'https://cdn.jsdelivr.net/npm/redgin@latest/dist/redgin.min.js';



// via npm

import { Redgin, watch, getset, html } from 'redgin';

```



2. **Use the Features:**



```javascript

// FetchApiComponent.ts

// Creating a Fetch Api Component that displays Todos using Getset, Watch
class FetchApi extends RedGin {
  // Reactive properties using getset
  ready = getset<boolean>(false);
  todos: any;

  // Initialize data from the API in the onInit lifecycle method
  onInit() {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => {
        this.todos = json;
        this.ready = true;
      });
  }
  
  // Render method for displaying the fetched data
  render() {       
    return html`
      ${watch(['ready'], 
        () => this.ready ? JSON.stringify(this.todos) : html`Loading...`
      )}`;
  }
}

// Define the custom element 'fetch-api'
customElements.define('fetch-api', FetchApi);

```
