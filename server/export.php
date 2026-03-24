<?php
// export.php - Export Registrations from CSV for Excel
date_default_timezone_set('Asia/Kolkata');

$file = __DIR__ . '/../Data/registrations.csv';

if (file_exists($file)) {
    // Set Headers for Download
    header('Content-Type: text/csv');
    header('Content-Disposition: attachment; filename="heguru_registrations_' . date('Y-m-d_Hi') . '.csv"');
    header('Pragma: no-cache');
    header('Expires: 0');

    // Output the file content directly
    readfile($file);
    exit;
} else {
    header('Content-Type: text/html');
    echo "<h1>No records found</h1>";
    echo "<p>The registration data file does not exist yet. Please submit a registration first.</p>";
    echo '<br><a href="../admin.html">Back to Admin</a>';
}
?>