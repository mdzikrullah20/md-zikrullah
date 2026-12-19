export default function SpamTrap() {
  return (
    <label aria-hidden="true" className="sr-only pointer-events-none">
      Leave this field blank
      <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
    </label>
  );
}
