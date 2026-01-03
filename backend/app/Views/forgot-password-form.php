<form method="post" action="<?= base_url('auth/update-password') ?>">
    <input type="hidden" name="token" value="<?= $token ?>" />
    <label>New Password</label><br>
    <input type="password" name="new_password" required /><br><br>

    <label>Confirm Password</label><br>
    <input type="password" name="confirm_password" required /><br><br>

    <button type="submit">Reset Password</button>
</form>
