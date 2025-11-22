export interface DataSource {
  name: string;
  description: string;
  provider: string;
  url: string;
  frequency: string;
  format: string;
  apiAvailable: boolean;
  notes?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  sources: DataSource[];
}

export const dataCategories: Category[] = [
  {
    id: "policy",
    name: "POLICY",
    description: "Central bank sentiment, interest rate expectations, and policy indicators",
    icon: "Building2",
    sources: [
      {
        name: "FOMC Statements & Minutes",
        description: "Official Federal Reserve policy statements and meeting minutes",
        provider: "Federal Reserve",
        url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
        frequency: "8 meetings/year",
        format: "HTML, PDF",
        apiAvailable: false,
        notes: "Sentiment analysis required for scoring"
      },
      {
        name: "Fed Speeches Archive",
        description: "Speeches by Federal Reserve officials",
        provider: "Federal Reserve",
        url: "https://www.federalreserve.gov/newsevents/speeches.htm",
        frequency: "Weekly",
        format: "HTML, PDF",
        apiAvailable: false,
        notes: "NLP sentiment extraction recommended"
      },
      {
        name: "CME FedWatch Tool",
        description: "Market-implied Fed Funds rate probabilities from futures",
        provider: "CME Group",
        url: "https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html",
        frequency: "Real-time",
        format: "Web scraping required",
        apiAvailable: false,
        notes: "Shows probability of rate changes at upcoming meetings"
      },
      {
        name: "SOFR Futures",
        description: "Secured Overnight Financing Rate futures for rate expectations",
        provider: "CME Group via FRED",
        url: "https://fred.stlouisfed.org/series/SOFR",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "FRED API key available for free"
      },
      {
        name: "OIS Rates",
        description: "Overnight Index Swap rates indicating Fed policy path",
        provider: "Federal Reserve (H.15)",
        url: "https://www.federalreserve.gov/releases/h15/",
        frequency: "Daily",
        format: "CSV, XML",
        apiAvailable: true,
        notes: "Historical data downloadable"
      },
      {
        name: "US Treasury Exchange Stabilization Fund",
        description: "Reports on FX intervention and reserve management",
        provider: "US Treasury",
        url: "https://home.treasury.gov/policy-issues/international/exchange-stabilization-fund",
        frequency: "Quarterly",
        format: "PDF reports",
        apiAvailable: false,
        notes: "Rare interventions in modern era"
      },
      {
        name: "5-Year Breakeven Inflation Rate",
        description: "Market-implied inflation expectations from TIPS spread",
        provider: "FRED (Federal Reserve Bank of St. Louis)",
        url: "https://fred.stlouisfed.org/series/T5YIE",
        frequency: "Daily",
        format: "CSV, JSON, XML",
        apiAvailable: true,
        notes: "Series ID: T5YIE"
      },
      {
        name: "10-Year Breakeven Inflation Rate",
        description: "Long-term inflation expectations from TIPS",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/T10YIE",
        frequency: "Daily",
        format: "CSV, JSON, XML",
        apiAvailable: true,
        notes: "Series ID: T10YIE"
      }
    ]
  },
  {
    id: "profits",
    name: "PROFITS",
    description: "Corporate earnings, commodity prices, and trade activity",
    icon: "TrendingUp",
    sources: [
      {
        name: "WTI Crude Oil Prices",
        description: "West Texas Intermediate crude oil spot price",
        provider: "EIA (Energy Information Administration)",
        url: "https://www.eia.gov/dnav/pet/pet_pri_spt_s1_d.htm",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Free API available from EIA"
      },
      {
        name: "Brent Crude Oil",
        description: "Brent crude oil spot price (global benchmark)",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/DCOILBRENTEU",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DCOILBRENTEU"
      },
      {
        name: "Copper Prices",
        description: "High-grade copper spot price (economic bellwether)",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/PCOPPUSDM",
        frequency: "Monthly (spot data daily via Yahoo)",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: PCOPPUSDM; use HG=F on Yahoo Finance for daily"
      },
      {
        name: "Gold Prices",
        description: "Gold spot price (USD per troy ounce)",
        provider: "FRED / Yahoo Finance",
        url: "https://fred.stlouisfed.org/series/GOLDAMGBD228NLBM",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: GOLDAMGBD228NLBM or GC=F on Yahoo"
      },
      {
        name: "Bloomberg Commodity Index",
        description: "Broad commodity price index",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/BCIR",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: BCIR"
      },
      {
        name: "S&P 500 Earnings Estimates",
        description: "Forward 12-month earnings estimates for S&P 500",
        provider: "Yardeni Research (free charts)",
        url: "https://www.yardeni.com/pub/sp500-earnings.pdf",
        frequency: "Weekly updates",
        format: "PDF charts",
        apiAvailable: false,
        notes: "Free research publication; manual extraction required"
      },
      {
        name: "S&P 500 Price Data",
        description: "S&P 500 index price for P/E and earnings correlation",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/%5EGSPC/",
        frequency: "Real-time",
        format: "CSV download",
        apiAvailable: true,
        notes: "Ticker: ^GSPC; free historical data API"
      },
      {
        name: "Baltic Dry Index",
        description: "Shipping cost index for dry bulk commodities (trade proxy)",
        provider: "Trading Economics / Investing.com",
        url: "https://tradingeconomics.com/commodity/baltic",
        frequency: "Daily",
        format: "Web scraping",
        apiAvailable: false,
        notes: "Free chart access; scraping needed for data"
      },
      {
        name: "Global Container Freight Index",
        description: "Container shipping rates (Freightos Baltic Index)",
        provider: "Freightos",
        url: "https://fbx.freightos.com/",
        frequency: "Weekly",
        format: "Web scraping",
        apiAvailable: false,
        notes: "Free index charts available"
      }
    ]
  },
  {
    id: "liquidity",
    name: "LIQUIDITY",
    description: "Central bank balance sheets, money markets, and crypto liquidity",
    icon: "Droplets",
    sources: [
      {
        name: "Federal Reserve Balance Sheet (H.4.1)",
        description: "Total assets and composition of Fed balance sheet",
        provider: "Federal Reserve",
        url: "https://www.federalreserve.gov/releases/h41/",
        frequency: "Weekly (Thursday)",
        format: "CSV, PDF",
        apiAvailable: true,
        notes: "Direct download available; FRED series: WALCL"
      },
      {
        name: "Fed Total Assets (WALCL)",
        description: "Total Federal Reserve assets (balance sheet size)",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/WALCL",
        frequency: "Weekly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: WALCL"
      },
      {
        name: "SOFR (Secured Overnight Financing Rate)",
        description: "Benchmark overnight rate replacing LIBOR",
        provider: "Federal Reserve NY / FRED",
        url: "https://fred.stlouisfed.org/series/SOFR",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: SOFR"
      },
      {
        name: "Effective Federal Funds Rate",
        description: "Actual overnight interbank lending rate",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/EFFR",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: EFFR"
      },
      {
        name: "Reverse Repo Operations",
        description: "Fed reverse repo facility usage (liquidity drain indicator)",
        provider: "Federal Reserve NY",
        url: "https://www.newyorkfed.org/markets/desk-operations/reverse-repo",
        frequency: "Daily",
        format: "CSV",
        apiAvailable: true,
        notes: "Shows money market liquidity conditions"
      },
      {
        name: "Total Stablecoin Market Cap",
        description: "Aggregate stablecoin supply (crypto liquidity proxy)",
        provider: "DefiLlama",
        url: "https://defillama.com/stablecoins",
        frequency: "Real-time",
        format: "JSON API",
        apiAvailable: true,
        notes: "Free API: https://stablecoins.llama.fi/stablecoins"
      },
      {
        name: "USDT Market Cap",
        description: "Tether stablecoin supply",
        provider: "CoinGecko / CoinMarketCap",
        url: "https://www.coingecko.com/en/coins/tether",
        frequency: "Real-time",
        format: "JSON API",
        apiAvailable: true,
        notes: "CoinGecko free API available"
      },
      {
        name: "Bitcoin & Ethereum Prices",
        description: "Major crypto prices as liquidity/risk sentiment indicators",
        provider: "Yahoo Finance / CoinGecko",
        url: "https://finance.yahoo.com/quote/BTC-USD",
        frequency: "Real-time",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Tickers: BTC-USD, ETH-USD"
      }
    ]
  },
  {
    id: "growth",
    name: "GROWTH",
    description: "GDP trackers, mobility, and real-time economic activity indicators",
    icon: "Activity",
    sources: [
      {
        name: "GDPNow",
        description: "Atlanta Fed real-time GDP growth estimate",
        provider: "Federal Reserve Bank of Atlanta",
        url: "https://www.atlantafed.org/cqer/research/gdpnow",
        frequency: "Updated ~16 times per quarter",
        format: "Web scraping / CSV",
        apiAvailable: false,
        notes: "Most popular real-time GDP tracker; data published on page"
      },
      {
        name: "NY Fed Weekly Economic Index (WEI)",
        description: "High-frequency economic activity index",
        provider: "Federal Reserve Bank of NY",
        url: "https://www.newyorkfed.org/research/policy/weekly-economic-index",
        frequency: "Weekly",
        format: "CSV, Excel",
        apiAvailable: true,
        notes: "Scaled to quarterly GDP growth rate"
      },
      {
        name: "Official GDP",
        description: "Quarterly GDP and real GDP (official BEA data)",
        provider: "BEA (Bureau of Economic Analysis)",
        url: "https://www.bea.gov/data/gdp/gross-domestic-product",
        frequency: "Quarterly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Free BEA API available"
      },
      {
        name: "Real GDP (FRED)",
        description: "Real Gross Domestic Product",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/GDPC1",
        frequency: "Quarterly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: GDPC1"
      },
      {
        name: "Google Mobility Reports",
        description: "Movement trends by location category (discontinued but historical available)",
        provider: "Google (archived)",
        url: "https://www.google.com/covid19/mobility/",
        frequency: "Discontinued (Oct 2022)",
        format: "CSV",
        apiAvailable: true,
        notes: "Historical data still useful; discontinued"
      },
      {
        name: "Apple Mobility Trends",
        description: "Mobility trends for driving, walking, transit (discontinued)",
        provider: "Apple (archived)",
        url: "https://covid19.apple.com/mobility",
        frequency: "Discontinued",
        format: "CSV",
        apiAvailable: true,
        notes: "Historical data available"
      },
      {
        name: "TSA Checkpoint Travel Numbers",
        description: "Daily TSA traveler throughput (mobility/activity proxy)",
        provider: "TSA",
        url: "https://www.tsa.gov/travel/passenger-volumes",
        frequency: "Daily",
        format: "Web scraping",
        apiAvailable: false,
        notes: "Current vs. prior year comparison; good activity indicator"
      },
      {
        name: "Retail Sales",
        description: "Monthly retail sales (official Census Bureau data)",
        provider: "US Census Bureau / FRED",
        url: "https://fred.stlouisfed.org/series/RSXFS",
        frequency: "Monthly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: RSXFS (Advance Retail Sales)"
      },
      {
        name: "Retail E-Commerce Sales",
        description: "E-commerce sales as % of total retail",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/ECOMPCTSA",
        frequency: "Quarterly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: ECOMPCTSA"
      },
      {
        name: "Redbook Retail Sales Index",
        description: "Weekly same-store sales (retail activity)",
        provider: "Redbook Research / Bloomberg",
        url: "https://www.bloomberg.com/",
        frequency: "Weekly",
        format: "Limited free access",
        apiAvailable: false,
        notes: "Some free data via financial news sites"
      }
    ]
  },
  {
    id: "stocks",
    name: "STOCKS",
    description: "Equity breadth, volatility, and cross-asset price data",
    icon: "BarChart3",
    sources: [
      {
        name: "NYSE Advance-Decline Line",
        description: "Daily advancing vs declining stocks on NYSE",
        provider: "NYSE / BarChart",
        url: "https://www.barchart.com/stocks/quotes/$NYAD/overview",
        frequency: "Daily",
        format: "Web scraping / CSV",
        apiAvailable: false,
        notes: "Symbol: $NYAD; good breadth indicator"
      },
      {
        name: "NASDAQ Advance-Decline",
        description: "Advancing vs declining stocks on NASDAQ",
        provider: "NASDAQ / Financial sites",
        url: "https://www.nasdaq.com/market-activity/daily-market-statistics",
        frequency: "Daily",
        format: "Web scraping",
        apiAvailable: false,
        notes: "Available on NASDAQ statistics page"
      },
      {
        name: "NYSE New Highs / New Lows",
        description: "Number of stocks making 52-week highs vs lows",
        provider: "NYSE / BarChart",
        url: "https://www.barchart.com/stocks/highs-lows/highs",
        frequency: "Daily",
        format: "Web scraping",
        apiAvailable: false,
        notes: "Classic breadth indicator"
      },
      {
        name: "VIX (CBOE Volatility Index)",
        description: "S&P 500 implied volatility (fear gauge)",
        provider: "CBOE / FRED / Yahoo Finance",
        url: "https://fred.stlouisfed.org/series/VIXCLS",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: VIXCLS; Yahoo ticker: ^VIX"
      },
      {
        name: "S&P 500 (SPX)",
        description: "S&P 500 index price data",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/%5EGSPC",
        frequency: "Real-time",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Ticker: ^GSPC"
      },
      {
        name: "NASDAQ 100 (NDX)",
        description: "NASDAQ 100 index price data",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/%5ENDX",
        frequency: "Real-time",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Ticker: ^NDX"
      },
      {
        name: "US Dollar Index (DXY)",
        description: "Trade-weighted dollar index",
        provider: "Yahoo Finance / Investing.com",
        url: "https://finance.yahoo.com/quote/DX-Y.NYB",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: DX-Y.NYB"
      },
      {
        name: "EUR/USD",
        description: "Euro to US dollar exchange rate",
        provider: "Yahoo Finance / FRED",
        url: "https://fred.stlouisfed.org/series/DEXUSEU",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DEXUSEU; Yahoo: EURUSD=X"
      },
      {
        name: "USD/JPY",
        description: "US dollar to Japanese yen",
        provider: "Yahoo Finance / FRED",
        url: "https://fred.stlouisfed.org/series/DEXJPUS",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DEXJPUS; Yahoo: JPY=X"
      },
      {
        name: "GBP/USD",
        description: "British pound to US dollar",
        provider: "Yahoo Finance / FRED",
        url: "https://fred.stlouisfed.org/series/DEXUSUK",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DEXUSUK; Yahoo: GBPUSD=X"
      },
      {
        name: "Gold Futures",
        description: "Gold futures price (safe haven asset)",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/GC%3DF",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: GC=F"
      },
      {
        name: "WTI Crude Futures",
        description: "Oil futures price",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/CL%3DF",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: CL=F"
      }
    ]
  },
  {
    id: "employment",
    name: "EMPLOYMENT",
    description: "Jobless claims, job postings, and gig economy indicators",
    icon: "Users",
    sources: [
      {
        name: "Initial Jobless Claims",
        description: "Weekly new unemployment insurance claims",
        provider: "US Department of Labor / FRED",
        url: "https://fred.stlouisfed.org/series/ICSA",
        frequency: "Weekly (Thursday)",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: ICSA; key leading indicator"
      },
      {
        name: "Continuing Jobless Claims",
        description: "Ongoing unemployment insurance claims",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/CCSA",
        frequency: "Weekly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: CCSA"
      },
      {
        name: "Unemployment Rate",
        description: "Monthly unemployment rate (official BLS)",
        provider: "BLS / FRED",
        url: "https://fred.stlouisfed.org/series/UNRATE",
        frequency: "Monthly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: UNRATE"
      },
      {
        name: "Nonfarm Payrolls",
        description: "Monthly employment change (NFP - most watched job metric)",
        provider: "BLS / FRED",
        url: "https://fred.stlouisfed.org/series/PAYEMS",
        frequency: "Monthly (first Friday)",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: PAYEMS"
      },
      {
        name: "Indeed Hiring Lab Data",
        description: "Job postings trends and labor market indicators",
        provider: "Indeed",
        url: "https://www.hiringlab.org/",
        frequency: "Weekly/Monthly updates",
        format: "Charts/Reports (scraping required)",
        apiAvailable: false,
        notes: "Free research publications; some data downloadable"
      },
      {
        name: "Indeed Job Postings on FRED",
        description: "Indeed job postings index",
        provider: "FRED (sourced from Indeed)",
        url: "https://fred.stlouisfed.org/series/IHLCHGUS",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: IHLCHGUS (US postings change)"
      },
      {
        name: "Glassdoor Job Listings",
        description: "Job openings and employer insights",
        provider: "Glassdoor",
        url: "https://www.glassdoor.com/research/",
        frequency: "Irregular research reports",
        format: "Reports/Articles",
        apiAvailable: false,
        notes: "Research blog has periodic labor market updates"
      },
      {
        name: "ZipRecruiter Job Market Data",
        description: "Job market trends and hiring indicators",
        provider: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/",
        frequency: "Various",
        format: "Reports",
        apiAvailable: false,
        notes: "Some free aggregate data in reports"
      },
      {
        name: "Uber Quarterly Reports",
        description: "Uber trips, driver activity (gig economy proxy)",
        provider: "Uber Investor Relations",
        url: "https://investor.uber.com/",
        frequency: "Quarterly",
        format: "PDF/HTML",
        apiAvailable: false,
        notes: "Earnings reports contain trip/engagement data"
      },
      {
        name: "Lyft Quarterly Reports",
        description: "Lyft rides and driver metrics",
        provider: "Lyft Investor Relations",
        url: "https://investor.lyft.com/",
        frequency: "Quarterly",
        format: "PDF/HTML",
        apiAvailable: false,
        notes: "Quarterly earnings data"
      },
      {
        name: "DoorDash Quarterly Data",
        description: "Food delivery volume and trends",
        provider: "DoorDash Investor Relations",
        url: "https://ir.doordash.com/",
        frequency: "Quarterly",
        format: "PDF/HTML",
        apiAvailable: false,
        notes: "Order volume in earnings reports"
      }
    ]
  },
  {
    id: "credit",
    name: "CREDIT",
    description: "Credit spreads, high-yield indicators, and money market stress",
    icon: "CreditCard",
    sources: [
      {
        name: "ICE BofA US High Yield OAS",
        description: "Option-adjusted spread for US high-yield bonds",
        provider: "FRED (ICE BofA data)",
        url: "https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: BAMLH0A0HYM2; key credit stress indicator"
      },
      {
        name: "ICE BofA BBB Corporate OAS",
        description: "BBB-rated corporate bond spreads",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/BAMLC0A4CBBB",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: BAMLC0A4CBBB"
      },
      {
        name: "10Y-2Y Treasury Spread",
        description: "Yield curve spread (recession indicator)",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/T10Y2Y",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: T10Y2Y; negative = inverted curve"
      },
      {
        name: "Moody's Seasoned Baa Corporate Bond Yield",
        description: "Baa corporate bond yields",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/DBAA",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DBAA"
      },
      {
        name: "HYG ETF Price",
        description: "iShares iBoxx High Yield Corporate Bond ETF (HY proxy)",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/HYG",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: HYG; liquid HY bond proxy"
      },
      {
        name: "JNK ETF Price",
        description: "SPDR Bloomberg High Yield Bond ETF",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/JNK",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: JNK; alternative HY proxy"
      },
      {
        name: "LQD ETF Price",
        description: "iShares iBoxx Investment Grade Corporate Bond ETF",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/LQD",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: LQD; investment-grade credit"
      },
      {
        name: "TED Spread",
        description: "3-month LIBOR vs 3-month Treasury (credit stress)",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/TEDRATE",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: TEDRATE (discontinued 2023; historical)"
      },
      {
        name: "SOFR-EFFR Spread",
        description: "Spread between SOFR and Fed Funds (modern stress indicator)",
        provider: "Calculated from FRED data",
        url: "https://fred.stlouisfed.org/",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Use SOFR and EFFR series; calculate spread"
      },
      {
        name: "3-Month Treasury Bill Rate",
        description: "Risk-free short-term rate benchmark",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/DTB3",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DTB3"
      },
      {
        name: "Commercial Paper Outstanding",
        description: "Total commercial paper outstanding (short-term corporate credit)",
        provider: "Federal Reserve / FRED",
        url: "https://fred.stlouisfed.org/series/COMPOUT",
        frequency: "Weekly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: COMPOUT"
      }
    ]
  },
  {
    id: "inflation",
    name: "INFLATION",
    description: "CPI, breakeven rates, and commodity input costs",
    icon: "TrendingUp",
    sources: [
      {
        name: "Consumer Price Index (CPI)",
        description: "Official monthly inflation measure",
        provider: "BLS / FRED",
        url: "https://fred.stlouisfed.org/series/CPIAUCSL",
        frequency: "Monthly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: CPIAUCSL; most watched inflation metric"
      },
      {
        name: "Core CPI",
        description: "CPI excluding food and energy (core inflation)",
        provider: "BLS / FRED",
        url: "https://fred.stlouisfed.org/series/CPILFESL",
        frequency: "Monthly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: CPILFESL"
      },
      {
        name: "Personal Consumption Expenditures (PCE)",
        description: "Fed's preferred inflation measure",
        provider: "BEA / FRED",
        url: "https://fred.stlouisfed.org/series/PCEPI",
        frequency: "Monthly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: PCEPI"
      },
      {
        name: "Core PCE",
        description: "PCE excluding food and energy",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/PCEPILFE",
        frequency: "Monthly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: PCEPILFE; Fed's primary target"
      },
      {
        name: "5-Year Breakeven Inflation",
        description: "5-year inflation expectations from TIPS",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/T5YIE",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: T5YIE (duplicate from Policy section)"
      },
      {
        name: "10-Year Breakeven Inflation",
        description: "10-year inflation expectations",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/T10YIE",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: T10YIE"
      },
      {
        name: "5Y5Y Forward Inflation Expectation",
        description: "5-year inflation expected 5 years from now",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/T5YIFR",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: T5YIFR; long-term expectations"
      },
      {
        name: "WTI Crude Oil",
        description: "Oil prices (key inflation input)",
        provider: "EIA / FRED",
        url: "https://fred.stlouisfed.org/series/DCOILWTICO",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DCOILWTICO"
      },
      {
        name: "Natural Gas Prices",
        description: "Henry Hub natural gas spot price",
        provider: "EIA / FRED",
        url: "https://fred.stlouisfed.org/series/DHHNGSP",
        frequency: "Daily",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: DHHNGSP"
      },
      {
        name: "Copper Prices",
        description: "Industrial metal input cost",
        provider: "FRED",
        url: "https://fred.stlouisfed.org/series/PCOPPUSDM",
        frequency: "Monthly (daily via Yahoo)",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: PCOPPUSDM"
      },
      {
        name: "Corn Futures",
        description: "Agricultural commodity (food inflation proxy)",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/ZC%3DF",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: ZC=F"
      },
      {
        name: "Wheat Futures",
        description: "Agricultural commodity",
        provider: "Yahoo Finance",
        url: "https://finance.yahoo.com/quote/ZW%3DF",
        frequency: "Real-time",
        format: "CSV",
        apiAvailable: true,
        notes: "Ticker: ZW=F"
      },
      {
        name: "Producer Price Index (PPI)",
        description: "Wholesale inflation (leading indicator for CPI)",
        provider: "BLS / FRED",
        url: "https://fred.stlouisfed.org/series/PPIACO",
        frequency: "Monthly",
        format: "CSV, JSON",
        apiAvailable: true,
        notes: "Series ID: PPIACO"
      }
    ]
  }
];
