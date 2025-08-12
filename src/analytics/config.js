const analyticsConfig = {
  // Google Analytics configuration
  googleAnalytics: {
    enabled: import.meta.env.VITE_GOOGLE_ANALYTICS_ID ? true : false,
    trackingId: import.meta.env.VITE_GOOGLE_ANALYTICS_ID,
    debug: import.meta.env.NODE_ENV === 'development'
  },

  // Event tracking categories
  events: {
    user: {
      login: 'User_Login',
      register: 'User_Register',
      profileUpdate: 'Profile_Update'
    },
    challenges: {
      start: 'Challenge_Start',
      complete: 'Challenge_Complete',
      fail: 'Challenge_Fail'
    },
    xp: {
      gain: 'XP_Gain',
      levelUp: 'Level_Up'
    },
    cart: {
      addItem: 'Cart_Add_Item',
      removeItem: 'Cart_Remove_Item',
      checkout: 'Cart_Checkout'
    }
  },

  // Feature-specific tracking
  features: {
    darkMode: 'Dark_Mode_Toggle',
    themeSwitch: 'Theme_Switch',
    languageChange: 'Language_Change'
  }
};

export default analyticsConfig;
