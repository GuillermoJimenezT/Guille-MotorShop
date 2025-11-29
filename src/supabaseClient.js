import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://eshcdojjlfulqchtehip.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzaGNkb2pqbGZ1bHFjaHRlaGlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzODIxMDMsImV4cCI6MjA3OTk1ODEwM30.yAv1d5MgtuflDquzmCmfeWA3iDfbLHplvhwo97BIKNA'

export const supabase = createClient(supabaseUrl, supabaseKey)