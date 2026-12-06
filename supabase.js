import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = 'https://kvpzsiidzqctujzgjjuh.supabase.co';

const SUPABASE_KEY = 'sb_publishable_X9VrRgE7LjPVsDrafBYo9g_wATrkYdx';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY);
