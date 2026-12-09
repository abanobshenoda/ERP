-- BME ERP - Database Initialization Script
-- This script runs when PostgreSQL starts for the first time

-- Create extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create extension for full-text search (used in Global Search)
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create default schema
CREATE SCHEMA IF NOT EXISTS public;