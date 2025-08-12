const Monitoring = {
  async checkAPIEndpoints() {
    const endpoints = [
      '/api/auth/health',
      '/api/products',
      '/api/cart',
      '/api/challenges'
    ];

    const results = await Promise.allSettled(
      endpoints.map(endpoint => 
        fetch(`${import.meta.env.VITE_API_URL}${endpoint}`)
          .then(response => ({
            endpoint,
            status: response.status,
            success: response.ok,
            message: response.statusText
          }))
          .catch(error => ({
            endpoint,
            status: null,
            success: false,
            message: error.message
          }))
      )
    );

    return results;
  },

  async checkCheckoutFlow() {
    try {
      // Simulate a basic checkout flow
      const cartAdd = await fetch(`${import.meta.env.VITE_API_URL}/api/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: 'test-product' })
      });

      const checkout = await fetch(`${import.meta.env.VITE_API_URL}/api/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartId: 'test-cart' })
      });

      return {
        success: cartAdd.ok && checkout.ok,
        details: {
          cartAdd: { status: cartAdd.status, ok: cartAdd.ok },
          checkout: { status: checkout.status, ok: checkout.ok }
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  async checkOptimization() {
    const lighthouse = await import('lighthouse');
    const chromeLauncher = await import('chrome-launcher');

    const chrome = await chromeLauncher.launch({
      chromeFlags: ['--headless']
    });

    const options = {
      port: chrome.port,
      onlyCategories: ['performance', 'best-practices', 'seo']
    };

    const runnerResult = await lighthouse(
      window.location.origin,
      options
    );

    await chrome.kill();

    return runnerResult.lhr;
  }
};

export default Monitoring;
