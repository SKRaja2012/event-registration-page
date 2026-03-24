<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $dataDir = __DIR__ . '/../Data';
    if (!file_exists($dataDir)) {
        if (!mkdir($dataDir, 0755, true)) {
            error_log("Failed to create directory: $dataDir");
        }
    }

    // Get JSON input
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid JSON input']);
        exit;
    }

    $type = $data['type'] ?? 'registration'; // 'registration', 'enquiry', or 'update_status'
    $timestamp = date('Y-m-d H:i:s');

    if ($type === 'update_status') {
        $regId = $data['registration_id'] ?? '';
        $newStatus = $data['status'] ?? 'Done';
        $file = $dataDir . '/registrations.csv';

        if (file_exists($file)) {
            $rows = [];
            if (($handle = fopen($file, "r")) !== FALSE) {
                while (($row = fgetcsv($handle)) !== FALSE) {
                    // Assuming Registration ID is the second column (index 1)
                    if ($row[1] === $regId) {
                        // Assuming Status is the last column
                        $row[count($row) - 1] = $newStatus;
                    }
                    $rows[] = $row;
                }
                fclose($handle);
            }

            if (($handle = fopen($file, "w")) !== FALSE) {
                foreach ($rows as $row) {
                    fputcsv($handle, $row);
                }
                fclose($handle);
                echo json_encode(['status' => 'success', 'message' => 'Status updated successfully']);
            } else {
                echo json_encode(['status' => 'error', 'message' => 'Could not open file for writing']);
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Registrations file not found']);
        }
        exit;
    }

    if ($type === 'enquiry') {
        $file = $dataDir . '/enquiries.csv';
        $headers = ['Date', 'Parent Name', 'Mobile', 'Email', 'State', 'City', 'Child Age', 'Program'];

        $row = [
            $timestamp,
            $data['parent_name'] ?? '',
            $data['mobile'] ?? '',
            $data['email'] ?? '',
            $data['state'] ?? '',
            $data['city'] ?? '',
            $data['child_age'] ?? '',
            $data['program'] ?? ''
        ];
    } else {
        $file = $dataDir . '/registrations.csv';
        $headers = ['Date', 'Reg ID', 'Student Name', 'DOB', 'Parent Name', 'Mobile', 'Email', 'State', 'City', 'Address', 'Program', 'Fee', 'Payment Method', 'Status'];

        $row = [
            $timestamp,
            $data['registration_id'] ?? '',
            $data['student_name'] ?? '',
            $data['dob'] ?? '',
            $data['parent_name'] ?? '',
            $data['mobile'] ?? '',
            $data['email'] ?? '',
            $data['state'] ?? '',
            $data['city'] ?? '',
            $data['address'] ?? '',
            $data['program'] ?? '',
            $data['fee'] ?? '',
            $data['payment_method'] ?? '',
            $data['status'] ?? 'Pending'
        ];
    }

    // Add headers if file doesn't exist
    $isNewFile = !file_exists($file);
    $fp = fopen($file, 'a');

    if ($isNewFile) {
        fputcsv($fp, $headers);
    }

    fputcsv($fp, $row);
    fclose($fp);

    echo json_encode(['status' => 'success', 'message' => 'Data saved successfully', 'registration_id' => $data['registration_id'] ?? '']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
}
?>