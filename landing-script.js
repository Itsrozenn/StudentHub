/* ══════════════════════════════════════════════════════
   StudentHub — Landing Page Script
   Checks for an active session; if found, redirects to dashboard.
   ══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            // Verify they are a student (not admin)
            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .single();

            if (profile && profile.role === 'student') {
                window.location.href = 'dashboard.html';
            }
        }
    } catch (e) {
        // No session or error — stay on landing
    }
});
