// import { createClient } from '@supabase/supabase-js' //this is wrong link 

//this is correct link
import { createClient } from 'https://esm.sh/@supabase/supabase-js'


let url = 'https://nefdjftultrcssmyfgqz.supabase.co'
let key = 'sb_publishable_6kjSlVhlZv3jDVdBjrNCEw_vARWnmrY'

const supabase = createClient(url, key)

// console.log(supabase);
export default supabase
