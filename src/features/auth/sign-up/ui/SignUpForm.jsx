import { Button, Form, Input, message } from "antd";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi";

const SignUpForm = () => {
    const navigate = useNavigate();

    const onFinish = async (values) => {
        try {
            const res = await authApi.register(values);
            message.success('Вы успешно зарегистрировались');
            navigate('/sign-in');
        } catch (e) {
            message.error(e?.response?.data?.message || 'Ошибка при регистрации');
        }
    };

    return (
        <Form layout="vertical" autoComplete="off" onFinish={onFinish}>
            <Form.Item label="Email" name={"email"} rules={[{ required: true, message: 'Введите email!' }, { type: 'email', message: 'Неккоректный email!' }]}>
                <Input placeholder="you@example.com" />
            </Form.Item>
            <Form.Item label="Пароль" name={"password"} rules={[{ required: true, message: 'Введите пароль!' }]}>
                <Input.Password placeholder="********" />
            </Form.Item>
            <Form.Item label="Подтверждение пароля" name={"confirmPassword"} rules={[
                { required: true, message: 'Подтвердите пароль!' },
                ({ getFieldValue }) => ({
                    validator(_, value) {
                        if (!value || getFieldValue('password') === value) {
                            return Promise.resolve();
                        }
                        return Promise.reject(new Error('Пароли не совпадают!'));
                    },
                }),
            ]}>
                <Input.Password placeholder="********" />
            </Form.Item>
            <Form.Item>
                <Button type="primary" htmlType="submit" block>
                    Зарегистрироваться
                </Button>
            </Form.Item>
        </Form>
    );
};

export default SignUpForm;
