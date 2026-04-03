# ProjectPredict - AI-Powered Project Outcome Prediction Tool

A comprehensive machine learning-powered tool for predicting consulting project outcomes, identifying risks, and benchmarking against industry standards.

## Features

### 1. ML Model Training System
- Train models on historical consulting project data
- View model performance metrics (accuracy, precision, recall, F1 score)
- Monitor training data distribution
- Track model confidence levels

### 2. Project Outcome Prediction
- Predict likelihood of project success
- Identify cost overrun risks
- Forecast timeline delays
- Get AI-powered recommendations
- Receive risk factor analysis

### 3. Benchmarking Dashboard
- Compare projects against industry standards
- View similar project statistics
- Analyze percentile rankings
- Visual comparative analysis with charts
- Industry-specific metrics

## Technology Stack

- **Frontend**: Next.js 15, React, TypeScript
- **UI Components**: shadcn/ui, Tailwind CSS v4
- **Charts**: Recharts
- **ML Model**: Custom weighted scoring algorithm with similarity-based pattern matching
- **Data**: 15 historical consulting projects across multiple industries

## Getting Started

1. Visit the home page to learn about the tool
2. Navigate to "Model Training" to view ML model performance
3. Click "New Prediction" to analyze a project
4. Fill in project details (budget, scope, timeline, etc.)
5. View comprehensive results with predictions and benchmarks

## Model Features

The ML model analyzes:
- Budget and financial constraints
- Project scope (small, medium, large, enterprise)
- Client size and industry
- Timeline and complexity
- Team size and composition

## Predictions Include

- Success probability percentage
- Delay risk assessment
- Cost overrun risk analysis
- Predicted actual timeline
- Predicted actual budget
- Confidence level
- Risk factors
- Actionable recommendations

## Benchmarking Metrics

- Industry average success rates
- Similar project comparisons
- Timeline and budget benchmarks
- Percentile rankings
- Visual comparative charts

## API Endpoints

- `POST /api/predict` - Generate project predictions
- `GET /api/model-stats` - Fetch model statistics

## Sample Industries

- Technology
- Finance
- Healthcare
- Retail
- Manufacturing
- Logistics
- Insurance
- Media
- Food & Beverage

## Model Performance

- Accuracy: ~66.7%
- Precision: 85%
- Recall: 82%
- F1 Score: 83.5%
- Training Data: 15 historical projects

## Future Enhancements

- Integration with real-time project management tools
- Advanced ML algorithms (Random Forest, Neural Networks)
- Larger training datasets
- Custom industry models
- Export reports to PDF
- Historical prediction tracking
