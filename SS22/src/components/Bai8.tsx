import React from "react";
import { Form, Input, Button, Select } from "antd";



const { Option } = Select;

interface FormValues {
  email: string;
  password: string;
  fullname: string;
  address: string;
  city: string;
  district: string;
  zipcode: string;
}

const RegisterForm: React.FC = () => {
  const onFinish = (values: FormValues) => {
    console.log("Form data:", values);
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h2 style={{ textAlign: "center" }}>Đăng ký tài khoản</h2>
      <Form<FormValues> layout="vertical" onFinish={onFinish}>
        {/* Email */}
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Nhập email!" }]}
        >
          <Input placeholder="Nhập email" />
        </Form.Item>

        {/* Mật khẩu */}
        <Form.Item
          label="Mật khẩu"
          name="password"
          rules={[{ required: true, message: "Nhập mật khẩu!" }]}
        >
          <Input.Password placeholder="Nhập mật khẩu" />
        </Form.Item>

        {/* Họ và tên */}
        <Form.Item label="Họ và tên" name="fullname">
          <Input placeholder="Ví dụ: Nguyễn Văn A" />
        </Form.Item>

        {/* Địa chỉ */}
        <Form.Item label="Địa chỉ" name="address">
          <Input placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
        </Form.Item>

        {/* Thành phố - Quận - Mã bưu điện */}
        <Form.Item label="Thành phố - Quận - Mã bưu điện" style={{ marginBottom: 0 }}>
          <Form.Item name="city" style={{ display: "inline-block", width: "32%" }}>
            <Select placeholder="Chọn thành phố">
              <Option value="hanoi">Hà Nội</Option>
              <Option value="hcm">Hồ Chí Minh</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="district"
            style={{ display: "inline-block", width: "32%", margin: "0 2%" }}
          >
            <Select placeholder="Chọn quận">
              <Option value="tx">Thanh Xuân</Option>
              <Option value="cg">Cầu Giấy</Option>
            </Select>
          </Form.Item>
          <Form.Item name="zipcode" style={{ display: "inline-block", width: "32%" }}>
            <Input placeholder="Mã bưu điện" />
          </Form.Item>
        </Form.Item>

        {/* Nút Submit */}
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default RegisterForm;
