import React from "react";
import { motion } from "framer-motion";
import { Monitor, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import "./ServiceTypeSection.css";

const ServiceTypeSectionC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <section className=" dark:bg-gray-900 py-16 px-6">
            <div className="max-w-5xl mx-auto text-center">
                {/* العنوان */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-8"
                >
                    {t("chooseServiceType")} <span className="text-green-600 dark:text-green-400">{t("serviceType")}</span>
                </motion.h2>

                {/* البطاقات */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* بطاقة 1 */}
                    <motion.div
                        className="service-card group bg-gray-50 dark:bg-gray-800 p-6 rounded-xl cursor-pointer flex flex-col items-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        onClick={() => navigate("/customers-offline")}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <Users className="w-16 h-16 text-green-600 dark:text-green-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                            {t("traditional")}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400">{t("traditionalDesc")}</p>
                    </motion.div>

                    {/* بطاقة 2 */}
                    <motion.div
                        className="service-card group bg-gray-50 dark:bg-gray-800 p-6 rounded-xl cursor-pointer flex flex-col items-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        onClick={() => navigate("/customers-freelance")}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <Monitor className="w-16 h-16 text-green-600 dark:text-green-400 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                            {t("freelance")}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400">{t("freelanceDesc")}</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ServiceTypeSectionC;
