-- ============================================================================
-- RUMAH AFFILIATE - ENUM MIGRATION FIX (STAGING & PRODUCTION)
-- File: fix_account_status_enum.sql
-- Target: Supabase Staging Database (public schema)
-- Description: Menambahkan status bisnis PENDING, APPROVED_UNASSIGNED, dan REJECTED
--              ke dalam ENUM account_status tanpa merusak struktur database.
-- ============================================================================

ALTER TYPE public.account_status ADD VALUE IF NOT EXISTS 'PENDING';
ALTER TYPE public.account_status ADD VALUE IF NOT EXISTS 'APPROVED_UNASSIGNED';
ALTER TYPE public.account_status ADD VALUE IF NOT EXISTS 'REJECTED';
